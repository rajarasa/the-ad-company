export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
  source: string;
}

export interface ContactSubmitResult {
  type: 'success' | 'error';
  text: string;
}

const FALLBACK_ERROR =
  'Unable to send your message right now. Please email info@theadcompany.ae directly.';

/**
 * Submit a quote/inquiry payload to /contact.php (handled by PHP on cPanel
 * and Vite middleware during local dev/preview), saving email, log, and Excel CSV.
 */
export async function submitContactForm(
  payload: ContactPayload
): Promise<ContactSubmitResult> {
  try {
    const response = await fetch('/contact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = (await response.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
      error?: string;
    } | null;

    if (!response.ok || !result?.success) {
      return {
        type: 'error',
        text: result?.error || FALLBACK_ERROR,
      };
    }

    return {
      type: 'success',
      text:
        result.message ||
        'Thank you! Your inquiry has been received and saved.',
    };
  } catch {
    return {
      type: 'error',
      text: FALLBACK_ERROR,
    };
  }
}
