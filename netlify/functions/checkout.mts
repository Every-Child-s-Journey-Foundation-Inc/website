// Creates a Stripe Checkout Session for a one-time or monthly donation.
// Needs STRIPE_SECRET_KEY in Netlify (a restricted key with write access to Checkout Sessions is enough).
// Products are created in Stripe with fixed IDs, one per program, so reports show gifts by program.

const PRODUCTS: Record<string, string> = {
  '': 'ecjf_general',
  general: 'ecjf_general',
  'therapy-grants': 'ecjf_therapy',
  'parent-workshops': 'ecjf_parent_workshops',
  'supplemental-scholarships': 'ecjf_scholarships',
  'music-therapy': 'ecjf_music_therapy',
  'technology-learning': 'ecjf_technology',
  'enrichment-scholarships': 'ecjf_enrichment',
  'school-agency-support': 'ecjf_school_support',
};

const LOCALES: Record<string, string> = { en: 'en', es: 'es', pt: 'pt-BR' };

const NOTE: Record<string, string> = {
  en: "Every Child's Journey Foundation is a 501(c)(3) nonprofit, EIN 39-4355181. Your gift is tax-deductible to the extent allowed by law. No goods or services were provided in exchange.",
  es: "Every Child's Journey Foundation es una organización 501(c)(3), EIN 39-4355181. Tu donación es deducible de impuestos según la ley. No se entregaron bienes ni servicios a cambio.",
  pt: "A Every Child's Journey Foundation é uma organização 501(c)(3), EIN 39-4355181. Sua doação é dedutível de impostos nos EUA conforme a lei. Nenhum bem ou serviço foi fornecido em troca.",
};

export default async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ error: 'not_configured' }, { status: 503 });

  let body: any;
  try { body = await req.json(); } catch { return Response.json({ error: 'bad_request' }, { status: 400 }); }

  const lang = ['en', 'es', 'pt'].includes(body.lang) ? body.lang : 'en';
  const monthly = body.freq === 'monthly';
  const dollars = Math.round(Number(body.amount));
  if (!Number.isFinite(dollars) || dollars < 5 || dollars > 25000) {
    return Response.json({ error: 'invalid_amount' }, { status: 400 });
  }
  const program = String(body.program ?? '');
  const product = PRODUCTS[program] ?? PRODUCTS.general;
  const origin = new URL(req.url).origin;
  const ref = typeof body.ref === 'string' && /^[a-z0-9-]{2,40}$/.test(body.ref) ? body.ref : '';

  const p = new URLSearchParams();
  p.set('mode', monthly ? 'subscription' : 'payment');
  p.set('locale', LOCALES[lang]);
  p.set('line_items[0][quantity]', '1');
  p.set('line_items[0][price_data][currency]', 'usd');
  p.set('line_items[0][price_data][product]', product);
  p.set('line_items[0][price_data][unit_amount]', String(dollars * 100));
  if (monthly) p.set('line_items[0][price_data][recurring][interval]', 'month');
  p.set('success_url', `${origin}/${lang}/thank-you/?type=donation&session_id={CHECKOUT_SESSION_ID}`);
  p.set('cancel_url', `${origin}/${lang}/donate/`);
  p.set('custom_text[submit][message]', NOTE[lang]);
  p.set('metadata[program]', program || 'general');
  p.set('metadata[lang]', lang);
  p.set('metadata[source]', 'website');
  if (ref) p.set('metadata[campaign_ref]', ref);
  if (monthly) {
    p.set('subscription_data[metadata][program]', program || 'general');
    p.set('subscription_data[description]', 'Monthly donation');
    if (ref) p.set('subscription_data[metadata][campaign_ref]', ref);
  } else {
    p.set('submit_type', 'donate');
    p.set('customer_creation', 'always');
    p.set('payment_intent_data[description]', 'Donation');
    p.set('payment_intent_data[metadata][program]', program || 'general');
    if (ref) p.set('payment_intent_data[metadata][campaign_ref]', ref);
  }

  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/x-www-form-urlencoded' },
    body: p,
  });
  const data: any = await r.json();
  if (!r.ok || !data.url) {
    console.error('stripe_error', data?.error?.code, data?.error?.message);
    return Response.json({ error: 'stripe_error' }, { status: 502 });
  }
  return Response.json({ url: data.url });
};

export const config = { path: '/api/checkout', rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
