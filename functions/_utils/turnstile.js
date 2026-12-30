/**
 * Cloudflare Turnstile: server-side check of the captcha token.
 *
 * The widget alone stops nothing, because a bot can post straight to the API.
 * This check is what makes it count.
 *
 * https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */
const VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * @param {Object} env - needs TURNSTILE_SECRET_KEY
 * @param {string} token - cf-turnstile-response from the form
 * @param {string|null} ip - visitor IP, optional
 * @returns {Promise<boolean>} true only when Cloudflare confirms the token.
 *   Any failure to reach Cloudflare counts as a failed check.
 */
async function verifyTurnstile(env, token, ip) {
  if (!token || typeof token !== 'string' || token.length > 2048) return false;

  const body = { secret: env.TURNSTILE_SECRET_KEY, response: token };
  if (ip) body.remoteip = ip;

  try {
    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const result = await res.json();
    if (!result.success) console.error('Turnstile rejected:', (result['error-codes'] || []).join(', '));
    return result.success === true;
  } catch (e) {
    console.error('Turnstile check failed:', e.message);
    return false;
  }
}

module.exports = { verifyTurnstile };
