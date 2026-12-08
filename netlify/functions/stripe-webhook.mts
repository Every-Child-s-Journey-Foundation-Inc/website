// Stripe webhook: sends the thank-you letter and tax receipt after every paid donation.
// Events: checkout.session.completed / checkout.session.async_payment_succeeded (one-time gifts)
// and invoice.paid (every monthly charge, including the first).
// Env (Netlify): STRIPE_WEBHOOK_SECRET, GMAIL_USER (sending Workspace mailbox), GMAIL_APP_PASSWORD.
// Template: /mnt/project-files/donaciones/carta-agradecimiento-donacion.md (approved wording).
import nodemailer from 'nodemailer';
import { ORG } from '../../src/data/site';

const enc = new TextEncoder();

async function verify(body: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((kv) => kv.split('=') as [string, string]));
  const t = Number(parts.t);
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${body}`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return sigs.some((s) => s.length === hex.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}

type Gift = { email: string; name: string; cents: number; date: Date; monthly: boolean; ref: string };

function giftFrom(event: any): Gift | null {
  const o = event.data?.object ?? {};
  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    // Subscriptions are receipted per charge through invoice.paid.
    if (o.mode !== 'payment' || o.payment_status !== 'paid') return null;
    return {
      email: o.customer_details?.email, name: o.customer_details?.name, cents: o.amount_total,
      date: new Date(o.created * 1000), monthly: false, ref: o.payment_intent || o.id,
    };
  }
  if (event.type === 'invoice.paid') {
    if (!o.subscription && !o.parent?.subscription_details) return null;
    if (!o.amount_paid) return null;
    return {
      email: o.customer_email, name: o.customer_name, cents: o.amount_paid,
      date: new Date((o.status_transitions?.paid_at || o.created) * 1000), monthly: true, ref: o.number || o.id,
    };
  }
  return null;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

function letter(g: Gift) {
  const amount = (g.cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const date = g.date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
  const receipt = `ECJF-${g.date.getUTCFullYear()}-${g.ref.slice(-10).toUpperCase()}`;
  const name = g.name?.trim() || 'Valued Donor';
  const addr = `${ORG.address.street}, ${ORG.address.city}, ${ORG.address.region} ${ORG.address.zip}, United States`;
  const intro = [
    'On behalf of Every Child’s Journey Foundation, Inc., and the children, families, and communities we serve, we extend our heartfelt gratitude for your generous donation.',
    'Your kindness is more than a contribution. It is an opportunity for a child to learn, grow, feel understood, and receive the support they deserve.',
    'Through your generosity, we are able to continue our mission of empowering children with unique abilities, learning differences, and financial hardship by providing access to education, therapy, essential care, and meaningful opportunities to thrive.',
    'Thank you for believing in our mission and for being part of a community that recognizes the potential within every child. Your generosity brings hope to families and helps us create a brighter, more inclusive future.',
  ];
  const rows: [string, string][] = [
    ['Receipt number', receipt],
    ['Donor', name],
    ['Donation amount', `${amount} USD`],
    ['Date of contribution', date],
    ['Type', g.monthly ? 'Monthly recurring' : 'One-time'],
    ['Payment', `Online via Stripe, reference ${g.ref}`],
  ];
  const org: [string, string][] = [
    ['Organization', ORG.legalName],
    ['Federal Tax-Exempt Status', '501(c)(3) public charity (exempt since September 10, 2025)'],
    ['Federal Tax Identification Number (EIN)', ORG.ein],
    ['Florida Charitable Registration Number', ORG.floridaReg],
    ['Registered Address', addr],
    ['Telephone', '+1 (305) 400-1640'],
    ['Email', ORG.email],
    ['Website', 'www.everychildsjourney.org'],
  ];
  const after = [
    'Every Child’s Journey Foundation, Inc. is a tax-exempt nonprofit organization under Section 501(c)(3) of the Internal Revenue Code. Your contribution is tax-deductible to the extent permitted by law under Section 170 of the Internal Revenue Code.',
    ...(g.monthly ? ['As a monthly donor, you will also receive a year-end summary of all your contributions each January.'] : []),
    'Please retain this written acknowledgment for your tax records and provide it to your tax professional as needed.',
    'Should you require additional documentation or assistance regarding your charitable contribution, please do not hesitate to contact us.',
  ];
  const fl = 'A COPY OF THE OFFICIAL REGISTRATION AND FINANCIAL INFORMATION MAY BE OBTAINED FROM THE DIVISION OF CONSUMER SERVICES BY CALLING TOLL-FREE (800-435-7352) WITHIN THE STATE OR VISITING www.FloridaConsumerHelp.com. REGISTRATION DOES NOT IMPLY ENDORSEMENT, APPROVAL, OR RECOMMENDATION BY THE STATE. Florida Charitable Registration No. CH80469.';
  const noGoods = 'No goods or services were provided in exchange for this contribution.';
  const sign = ['With heartfelt gratitude,', '', 'Board of Directors', ORG.legalName, '', 'Together, guiding every child’s journey with hope, care, and opportunity.'];

  const text = [
    `Dear ${name},`, '', ...intro.flatMap((p) => [p, '']),
    'OFFICIAL CHARITABLE CONTRIBUTION ACKNOWLEDGMENT & TAX RECEIPT', '',
    ...rows.map(([k, v]) => `${k}: ${v}`), '', noGoods, '',
    ...org.map(([k, v]) => `${k}: ${v}`), '', ...after.flatMap((p) => [p, '']),
    ...sign, '', addr, `+1 (305) 400-1640 · ${ORG.email} · www.everychildsjourney.org`, '', '---', 'Florida Charitable Solicitation Disclosure', fl,
  ].join('\n');

  const tr = (r: [string, string][]) => r.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#58595b;vertical-align:top">${esc(k)}</td><td style="padding:4px 0;font-weight:600">${esc(v)}</td></tr>`).join('');
  const html = `<!doctype html><html><body style="margin:0;background:#fffdf8;font-family:Arial,Helvetica,sans-serif;color:#2b2c2e;line-height:1.55">
<div style="max-width:640px;margin:0 auto;padding:24px">
<div style="text-align:center;padding:16px 0;border-bottom:4px solid #e09f11"><img src="${ORG.url}/logo.png" alt="Every Child's Journey Foundation" width="180" style="max-width:180px;height:auto"></div>
<p style="margin-top:24px">Dear ${esc(name)},</p>
${intro.map((p) => `<p>${esc(p)}</p>`).join('')}
<div style="background:#fff;border:1px solid #f0d9a4;border-radius:12px;padding:16px 20px;margin:24px 0">
<h2 style="font-size:15px;letter-spacing:.04em;margin:0 0 12px">OFFICIAL CHARITABLE CONTRIBUTION ACKNOWLEDGMENT &amp; TAX RECEIPT</h2>
<table style="font-size:14px;border-collapse:collapse">${tr(rows)}</table>
<p style="font-weight:700;margin:12px 0">${noGoods}</p>
<table style="font-size:13px;border-collapse:collapse">${tr(org)}</table>
</div>
${after.map((p) => `<p>${esc(p)}</p>`).join('')}
<p>With heartfelt gratitude,<br><br><strong>Board of Directors</strong><br>${esc(ORG.legalName)}</p>
<p style="color:#8a5c00;font-style:italic">Together, guiding every child’s journey with hope, care, and opportunity.</p>
<p style="font-size:13px;color:#58595b">${esc(addr)}<br>+1 (305) 400-1640 · <a href="mailto:${ORG.email}" style="color:#8a5c00">${ORG.email}</a> · <a href="${ORG.url}" style="color:#8a5c00">www.everychildsjourney.org</a></p>
<hr style="border:0;border-top:1px solid #e5dfd2;margin:24px 0">
<p style="font-size:11px;color:#58595b"><strong>Florida Charitable Solicitation Disclosure</strong><br>${esc(fl)}</p>
</div></body></html>`;

  return { subject: `Thank you for your gift to Every Child's Journey Foundation – Tax receipt #${receipt}`, text, html };
}

export default async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!secret || !user || !pass) return new Response('Not configured', { status: 503 });

  const body = await req.text();
  if (!(await verify(body, req.headers.get('stripe-signature'), secret))) return new Response('Bad signature', { status: 400 });

  const event = JSON.parse(body);
  const gift = giftFrom(event);
  if (!gift?.email) return new Response(JSON.stringify({ ignored: event.type }), { status: 200 });

  const mail = letter(gift);
  const transport = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } });
  await transport.sendMail({
    from: `"Every Child's Journey Foundation" <${user}>`,
    to: gift.email,
    bcc: user, // keeps a copy of every receipt in the foundation's mailbox
    replyTo: ORG.email,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
  });
  return new Response(JSON.stringify({ sent: true }), { status: 200 });
};

export const config = { path: '/api/stripe-webhook' };

// Exported for local preview only.
export { letter, giftFrom };
