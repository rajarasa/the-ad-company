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

// Honeypot check: silently accept spam submissions without sending email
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

$name = $cleanHeaderValue((string)($data['name'] ?? ''));
$email = $cleanHeaderValue((string)($data['email'] ?? ''));
$subject = $cleanHeaderValue((string)($data['subject'] ?? ''));
$message = trim((string)($data['message'] ?? ''));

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

$to = 'info@theadcompany.ae';
$mailSubject = $subject !== ''
    ? 'Quote Request: ' . $subject . ' — ' . $name
    : 'New Quote Request from ' . $name . ' (theadcompany.ae)';

$bodyLines = [
    'You have received a new quote request from theadcompany.ae:',
    '',
    'Name:    ' . $name,
    'Email:   ' . $email,
    'Subject: ' . ($subject !== '' ? $subject : '(Not specified)'),
    '',
    'Message:',
    '----------------------------------------',
    $message,
    '----------------------------------------',
    '',
    'Submitted at: ' . gmdate('Y-m-d H:i:s') . ' UTC',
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

if ($sent) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your inquiry has been sent to our Dubai team.',
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Unable to send your message right now. Please email info@theadcompany.ae directly.',
    ]);
}
