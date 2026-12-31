// Sends form submissions to Formspree (https://formspree.io) instead of a
// database — every lead arrives as an email and also shows up in the
// Formspree dashboard, with no backend to run or maintain.
//
// Setup: create a free form at https://formspree.io, copy its endpoint
// (looks like https://formspree.io/f/xxxxxxxx), and set it as
// VITE_FORMSPREE_ENDPOINT in your environment (e.g. in Vercel's
// Environment Variables, then redeploy).

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

interface SubmitLeadOptions {
  /** Short label identifying which form this came from, e.g. "Booking Request". */
  formType: string;
  /** Form field values to include in the notification email. */
  fields: Record<string, string | boolean | number>;
}

export async function submitLead({ formType, fields }: SubmitLeadOptions): Promise<{ ok: boolean }> {
  if (!FORMSPREE_ENDPOINT) {
    console.warn(
      'VITE_FORMSPREE_ENDPOINT is not set — form submissions will not be delivered. ' +
        'Create a form at https://formspree.io and set the endpoint as an environment variable.'
    );
    return { ok: false };
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...fields,
        _subject: `New ${formType} — Albuquerque Detailing Pros`,
        formType,
        submittedAt: new Date().toISOString(),
        sourcePage: typeof window !== 'undefined' ? window.location.pathname : undefined,
      }),
    });

    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
