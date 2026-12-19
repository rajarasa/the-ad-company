<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'error' => 'Method not allowed. Please submit via POST.',
    ]);
    exit;
}

$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody !== false ? $rawBody : '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Invalid request payload.',
    ]);
    exit;
}

// Honeypot check: silently accept spam submissions without sending email or logging
$honeypot = trim((string)($data['website'] ?? ''));
if ($honeypot !== '') {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your inquiry has been received.',
    ]);
    exit;
}

$cleanHeaderValue = static function (string $val): string {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', $val));
};

$safeSpreadsheetCell = static function (string $val): string {
    $trimmed = trim($val);
    if ($trimmed !== '' && preg_match('/^[=+@\\t\\r-]/', $trimmed) === 1 && preg_match('/^\\+?[0-9\\s\\-().]+$/', $trimmed) !== 1) {
        return "'" . $trimmed;
    }
    return $trimmed;
};

$name = $cleanHeaderValue((string)($data['name'] ?? ''));
$email = $cleanHeaderValue((string)($data['email'] ?? ''));
$subject = $cleanHeaderValue((string)($data['subject'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$source = $cleanHeaderValue((string)($data['source'] ?? 'Website'));

if ($name === '' || mb_strlen($name) < 2) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please enter your name.',
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please enter a valid email address.',
    ]);
    exit;
}

if ($message === '' || mb_strlen($message) < 5) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Please tell us a bit about your project.',
    ]);
    exit;
}

$submittedAt = gmdate('Y-m-d H:i:s') . ' UTC';
$ipAddress = $cleanHeaderValue((string)($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
$userAgent = $cleanHeaderValue((string)($_SERVER['HTTP_USER_AGENT'] ?? 'unknown'));

$to = 'info@theadcompany.ae';
$mailSubject = $subject !== ''
    ? 'Quote Request: ' . $subject . ' — ' . $name
    : 'New Quote Request from ' . $name . ' (theadcompany.ae)';

$bodyLines = [
    'You have received a new quote request from theadcompany.ae:',
    '',
    'Source:  ' . $source,
    'Name:    ' . $name,
    'Email:   ' . $email,
    'Subject: ' . ($subject !== '' ? $subject : '(Not specified)'),
    '',
    'Message:',
    '----------------------------------------',
    $message,
    '----------------------------------------',
    '',
    'Submitted at: ' . $submittedAt,
    'IP Address:   ' . $ipAddress,
];
$body = implode("\r\n", $bodyLines);

$headers = [
    'From: The Ad Company Website <no-reply@theadcompany.ae>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, $mailSubject, $body, implode("\r\n", $headers));

// Persist local log & Excel-ready CSV inside dist/submissions/
$storageDir = __DIR__ . '/submissions';
if (!is_dir($storageDir)) {
    @mkdir($storageDir, 0750, true);
}

$logSaved = false;
$logFile = $storageDir . '/contact-submissions.log';
$flatMessage = str_replace(["\r\n", "\r", "\n"], ' ', $message);
$logEntry = sprintf(
    "[%s] [Source: %s] Name: %s | Email: %s | Subject: %s | MailSent: %s | IP: %s | UA: %s | Message: %s\n",
    $submittedAt,
    $source,
    $name,
    $email,
    $subject !== '' ? $subject : '-',
    $sent ? 'YES' : 'NO',
    $ipAddress,
    $userAgent,
    $flatMessage
);
if (@file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX) !== false) {
    $logSaved = true;
}

$excelSaved = false;
$csvFile = $storageDir . '/leads.csv';
$csvHeaders = [
    'Submitted At (UTC)',
    'Source',
    'Name',
    'Email',
    'Subject',
    'Message',
    'Mail Sent',
    'IP Address',
];
$csvRow = [
    $submittedAt,
    $safeSpreadsheetCell($source),
    $safeSpreadsheetCell($name),
    $safeSpreadsheetCell($email),
    $safeSpreadsheetCell($subject !== '' ? $subject : '-'),
    $safeSpreadsheetCell($flatMessage),
    $sent ? 'Yes' : 'No',
    $ipAddress,
];

$fp = @fopen($csvFile, 'c+');
if ($fp !== false) {
    if (@flock($fp, LOCK_EX)) {
        clearstatcache(true, $csvFile);
        $size = filesize($csvFile);
        if ($size === false || $size === 0) {
            // Write UTF-8 BOM so Microsoft Excel opens Arabic/special characters cleanly
            fwrite($fp, "\xEF\xBB\xBF");
            fputcsv($fp, $csvHeaders);
        } else {
            fseek($fp, 0, SEEK_END);
        }
        $written = fputcsv($fp, $csvRow);
        fflush($fp);
        @flock($fp, LOCK_UN);
        $excelSaved = ($written !== false);
    }
    fclose($fp);
}

if ($sent || ($logSaved && $excelSaved)) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'mailSent' => $sent,
        'logged' => $logSaved,
        'excelSaved' => $excelSaved,
        'message' => 'Thank you! Your inquiry has been received and saved.',
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Unable to process your request right now. Please email info@theadcompany.ae directly.',
    ]);
}
