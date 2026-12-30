/**
 * Enquiries — Cloudflare Pages Function
 *
 * POST /api/contact
 *
 * Checks the captcha, then emails the enquiry to Bev. Used by the contact form,
 * the affordability quote form and the first-time buyer wizard.
 *
 * Nothing is stored. If the email cannot be sent the visitor is told, because
 * there is no other copy of their enquiry.
 *
 * The CRM link was removed in December 2026. See CLAUDE.md, "Enquiries".
 */
const { verifyTurnstile } = require('../_utils/turnstile');
const { sendEnquiryEmail, oneLine } = require('../_utils/email');

const ALLOWED_ORIGINS = [
  'https://bmortgageservices.co.uk',
  'https://www.bmortgageservices.co.uk',
  'http://localhost:8788'
];

const REQUIRED_ENV = ['SENDGRID_API_KEY', 'ENQUIRY_TO_EMAIL', 'ENQUIRY_FROM_EMAIL', 'TURNSTILE_SECRET_KEY'];

// A human cannot read the page and complete the form faster than this.
const MIN_SUBMIT_MS = 2500;

const ENQUIRY_LABELS = {
  'first-time': 'First-time buyer mortgage',
  'first-time-buyer': 'First-time buyer mortgage',
  'remortgage': 'Remortgaging',
  'moving': 'Moving home',
  'btl': 'Buy-to-let',
  'protection': 'Protection',
  'employer': 'Employer',
  'affordability_quote': 'Affordability calculator quote',
  'other': 'Other'
};

const DEAL_END_LABELS = {
  '0-3m': 'within 3 months',
  '3-6m': '3-6 months',
  '6-12m': '6-12 months',
  '12m+': 'more than 12 months',
  'unknown': 'already ended or unknown'
};

function buildCorsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.indexOf(origin) !== -1 ? origin : ALLOWED_ORIGINS[0],
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin'
  };
}

/** Visitor input as a trimmed, length-limited string. */
function clean(value, max) {
  return value === undefined || value === null ? '' : String(value).trim().slice(0, max);
}

function labelFor(labels, value) {
  return Object.prototype.hasOwnProperty.call(labels, value) ? labels[value] : value;
}

export async function onRequestOptions(context) {
  return new Response(null, { status: 204, headers: buildCorsHeaders(context.request) });
}

export async function onRequestPost(context) {
  const { env, request } = context;
  const headers = { ...buildCorsHeaders(request), 'Content-Type': 'application/json' };
  const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });

  const missing = REQUIRED_ENV.filter((k) => !env[k]);
  if (missing.length) {
    console.error('Missing environment variables:', missing.join(', '));
    return reply(503, { success: false, error: 'This form isn’t working at the moment. Please call 01452 925209.' });
  }

  let data;
  try {
    data = await request.json();
  } catch (e) {
    data = null;
  }
  if (!data || typeof data !== 'object') return reply(400, { success: false, error: 'Invalid request' });

  // Spam rejections return success so bots see no signal to retry or adapt.
  if (clean(data.website, 100)) return reply(200, { success: true });
  if (typeof data.elapsed_ms === 'number' && data.elapsed_ms < MIN_SUBMIT_MS) return reply(200, { success: true });

  const name = oneLine(clean(data.name, 200), 200);
  const email = clean(data.email, 254);
  if (!name) return reply(400, { success: false, error: 'Please add your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(400, { success: false, error: 'Please check your email address.' });
  }

  const human = await verifyTurnstile(env, data.turnstile_token, request.headers.get('CF-Connecting-IP'));
  if (!human) {
    return reply(403, { success: false, error: 'The security check didn’t go through. Please try again, or call 01452 925209.' });
  }

  const type = labelFor(ENQUIRY_LABELS, clean(data.enquiry_type, 60));
  const dealEnd = clean(data.deal_end, 40);
  const rows = [
    ['Name', name],
    ['Email', email],
    ['Phone', clean(data.phone, 50)],
    ['Interested in', type],
    ['Employer who mentioned Bev', clean(data.employer, 200)],
    ['Sent by', clean(data.referrer, 200)],
    // Only the contact form asks. Other forms leave it out, which is not a yes.
    ['Marketing emails', typeof data.marketing === 'boolean' ? (data.marketing ? 'YES, opted in' : 'NO') : 'NO (not asked on this form)'],
    ['Page topic', clean(data.topic, 60)],
    ['Current deal ends', dealEnd && labelFor(DEAL_END_LABELS, dealEnd)],
    ['Campaign', ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => clean(data[k], 100)).filter(Boolean).join(' / ')]
  ]
    // One line each, so nobody can fake an extra row by typing a line break.
    .map((row) => [row[0], oneLine(row[1] || '', 300)])
    .filter((row) => row[1]);

  const text = rows.map((row) => row[0] + ': ' + row[1]).join('\n') +
    '\n\nMessage:\n' + (clean(data.message, 5000) || '(none)') +
    '\n\n---\nSent from the website. Reply to this email to answer ' + name + '.';

  try {
    await sendEnquiryEmail(env, { name, email, subject: 'Website enquiry: ' + name + (type ? ' (' + type + ')' : ''), text });
  } catch (e) {
    console.error('Enquiry email failed:', e.message);
    return reply(502, { success: false, error: 'Sorry, your message didn’t send. Please try again, or call 01452 925209.' });
  }

  return reply(200, { success: true });
}
