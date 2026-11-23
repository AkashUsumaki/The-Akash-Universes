/**
 * Contact form backend abstraction.
 *
 * To connect a real provider later, fill in PROVIDER_CONFIG and extend
 * sendContactMessage — the UI calls this single function and handles the
 * result states, so no UI rewrite is needed.
 *
 * Supported patterns (pick one later):
 *  - Formspree:  endpoint: "https://formspree.io/f/<your-id>"
 *  - EmailJS:    integrate @emailjs/browser and call it here
 *  - Custom:     POST to your API / serverless function
 */
type ContactPayload = {
  name: string;
  email: string;
  message: string;
};

export type ContactResult =
  | { ok: true }
  | { ok: false; reason: 'not-configured' | 'network' };

const PROVIDER_CONFIG = {
  /** e.g. "https://formspree.io/f/abcd1234" — leave "" until a real endpoint exists */
  endpoint: '',
};

export const isContactBackendConfigured = () => Boolean(PROVIDER_CONFIG.endpoint);

export async function sendContactMessage(payload: ContactPayload): Promise<ContactResult> {
  if (!isContactBackendConfigured()) {
    return { ok: false, reason: 'not-configured' };
  }
  try {
    const res = await fetch(PROVIDER_CONFIG.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok ? { ok: true } : { ok: false, reason: 'network' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
