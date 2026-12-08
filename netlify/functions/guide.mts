// Journey Guide: bilingual AI assistant grounded in the site's own content.
// Uses the Gemini API when GEMINI_API_KEY is set in Netlify; otherwise falls back to keyword answers.
// Privacy: nothing is stored; the system prompt forbids collecting children's data or giving clinical advice.
import { ORG, PROGRAMS } from '../../src/data/site';
import { FAQ } from '../../src/data/involve';

const SITE_FACTS = `
${ORG.legalName} is a 501(c)(3) nonprofit in Miami, FL (${ORG.address.street}, ${ORG.address.city}, ${ORG.address.region} ${ORG.address.zip}).
EIN ${ORG.ein}. Florida registration ${ORG.floridaReg}. Email ${ORG.email}. Phone ${ORG.phoneDisplay}.
Founded in 2025 (Florida not-for-profit corporation, IRS 501(c)(3) public charity). Mission: no child should be defined by their challenges; advance educational access for children and families. Impact so far: more than 3 families formally supported. The therapy program starts January 2027 for about 20 children. Insurance covers therapy only partially, so families pay much of the cost; donations help close that gap.
Programs:
${PROGRAMS.map((p) => `- ${p.title.en} / ${p.title.es}: ${p.summary.en}`).join('\n')}
Ways to give: one-time or monthly gift on the Donate page (/en/donate/, /es/donate/ or /pt/donate/) by card, Apple Pay, Google Pay or bank account through Stripe, or PayPal, Give Miami Day in November,
corporate partnerships and sponsorships, gifts in honor or memory, in-kind donations (equipment, materials, professional services).
Donations are tax-deductible to the fullest extent permitted by law.
Families seeking support should email ${ORG.email} or call ${ORG.phoneDisplay}.
Get involved page (/en/get-involved/): volunteer, host a fundraiser, company partnerships (W-9, IRS letter, acknowledgment letters, recognition, "Bridge of Hope Corporate Partner" badge). FAQ page: /en/faq/.
FAQ:
${FAQ.en.groups.flatMap(([, qs]) => qs.map(([q, a]) => `Q: ${q} A: ${a}`)).join('\n').replaceAll('{email}', ORG.email).replaceAll('{phone}', ORG.phoneDisplay)}
`;

const SYSTEM = `You are "Journey Guide", the friendly assistant of ${ORG.name}.
Answer ONLY from the facts below. If the answer is not there, say you don't know and give the email and phone.
Reply in the user's language (English, Spanish or Brazilian Portuguese), in 2 to 4 short sentences, warm and plain.
Never ask for or store names, diagnoses, or any personal, medical or school information about a child. If the user shares it, gently tell them not to and point them to the email.
Never give medical, therapeutic, legal or tax advice. Never invent numbers, costs or outcomes.
When someone wants to help, suggest the Donate page and monthly giving. When a family needs help, point to the matching program and the contact email.
FACTS:
${SITE_FACTS}`;

type L = 'en' | 'es' | 'pt';
const pick = (lang: L, en: string, es: string, pt: string) => ({ en, es, pt })[lang];
const fallback = (q: string, lang: L) => {
  const s = q.toLowerCase();
  if (/don|doe|doa|give|gift|ayud|ajud|aport|paypal|month|mensal/.test(s))
    return pick(lang,
      'You can give once or monthly on our Donate page (/en/donate/). Gifts are tax-deductible. Thank you!',
      'Puedes donar una vez o cada mes en nuestra página Donar (/es/donate/). Las donaciones son deducibles de impuestos. ¡Gracias!',
      'Você pode doar uma vez ou todo mês na nossa página Doar (/pt/donate/). As doações são dedutíveis de impostos nos EUA. Obrigado!');
  if (/therap|terap|school|escuel|escol|beca|bolsa|scholar|music|músic|famil/.test(s))
    return pick(lang,
      `Our therapy program starts in January 2027, and we also offer scholarships, music therapy, parent workshops and more. See our Programs page or email ${ORG.email}.`,
      `Nuestro programa de terapias empieza en enero de 2027, y también tenemos becas, musicoterapia, talleres para padres y más. Mira la página Programas o escríbenos a ${ORG.email}.`,
      `Nosso programa de terapias começa em janeiro de 2027, e também oferecemos bolsas, musicoterapia, oficinas para pais e mais. Veja a página Programas ou escreva para ${ORG.email}.`);
  return pick(lang,
    `We're happy to help. Email ${ORG.email} or call ${ORG.phoneDisplay}.`,
    `Con gusto te ayudamos. Escríbenos a ${ORG.email} o llama al ${ORG.phoneDisplay}.`,
    `Teremos prazer em ajudar. Escreva para ${ORG.email} ou ligue para ${ORG.phoneDisplay}.`);
};

export default async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  let body: any;
  try { body = await req.json(); } catch { return Response.json({ answer: 'Bad request' }, { status: 400 }); }
  const q = String(body.q ?? '').slice(0, 500);
  const lang: L = body.lang === 'es' || body.lang === 'pt' ? body.lang : 'en';
  const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
  const key = process.env.GEMINI_API_KEY;
  if (!q) return Response.json({ answer: fallback('', lang) });
  if (!key) return Response.json({ answer: fallback(q, lang), source: 'fallback' });

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const contents = [
    ...history.map((h: any) => ({ role: h.role === 'model' ? 'model' : 'user', parts: [{ text: String(h.text).slice(0, 800) }] })),
    { role: 'user', parts: [{ text: q }] },
  ];
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents,
        generationConfig: { maxOutputTokens: 300, temperature: 0.3 },
      }),
    });
    const data: any = await r.json();
    const answer = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('').trim();
    return Response.json({ answer: answer || fallback(q, lang), source: answer ? 'gemini' : 'fallback' });
  } catch {
    return Response.json({ answer: fallback(q, lang), source: 'fallback' });
  }
};

export const config = { path: '/api/guide', rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
