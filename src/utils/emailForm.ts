export const BREAKSY_SUPPORT_EMAIL = 'breaksyapps@gmail.com';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${BREAKSY_SUPPORT_EMAIL}`;

export interface EmailSubmissionResult {
  ok: boolean;
  needsActivation?: boolean;
  errorMessage?: string;
}

/**
 * Submits a Contact or Account Deletion payload directly to breaksyapps@gmail.com
 * via FormSubmit's AJAX endpoint so static deployments send emails without a backend.
 */
export async function sendFormEmail(
  payload: Record<string, string>,
): Promise<EmailSubmissionResult> {
  try {
    const response = await fetch(FORMSUBMIT_AJAX_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...payload,
        _captcha: 'false',
        _template: 'table',
      }),
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const isSuccess =
      response.ok && (data?.success === true || data?.success === 'true');

    if (isSuccess) {
      return { ok: true };
    }

    const message = data?.message || 'Unable to send automatically right now.';
    const needsActivation = /activat|confirm/i.test(message);

    return {
      ok: false,
      needsActivation,
      errorMessage: message,
    };
  } catch {
    return {
      ok: false,
      errorMessage:
        'Network error or browser privacy blocker prevented automatic delivery. You can retry or send via your email app below.',
    };
  }
}

export function generateReferenceId(prefix: string): string {
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}-${randomPart}`;
}
