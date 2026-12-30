/**
 * Sends an enquiry to Bev's inbox through SendGrid.
 *
 * Plain text only: nothing a visitor types is ever treated as HTML.
 */
const SENDGRID_URL = 'https://api.sendgrid.com/v3/mail/send';

/** Header values must be a single line. */
function oneLine(value, max) {
  return String(value).replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);
}

/**
 * @param {Object} env - SENDGRID_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
 * @param {Object} enquiry
 * @param {string} enquiry.name
 * @param {string} enquiry.email - used as reply-to, so Bev can just hit reply
 * @param {string} enquiry.subject
 * @param {string} enquiry.text
 * @throws when SendGrid does not accept the message
 */
async function sendEnquiryEmail(env, enquiry) {
  const res = await fetch(SENDGRID_URL, {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + env.SENDGRID_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: env.ENQUIRY_TO_EMAIL }] }],
      from: { email: env.ENQUIRY_FROM_EMAIL, name: 'B Mortgage Services website' },
      reply_to: { email: enquiry.email, name: oneLine(enquiry.name, 100) },
      subject: oneLine(enquiry.subject, 150),
      content: [{ type: 'text/plain', value: enquiry.text }],
      // Personal details should not pass through tracking links.
      tracking_settings: {
        click_tracking: { enable: false, enable_text: false },
        open_tracking: { enable: false }
      }
    })
  });

  if (!res.ok) {
    // SendGrid's error body describes the request, not the visitor.
    throw new Error('SendGrid ' + res.status + ': ' + (await res.text()).slice(0, 300));
  }
}

module.exports = { sendEnquiryEmail, oneLine };
