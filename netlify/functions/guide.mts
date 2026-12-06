// Journey Guide: bilingual AI assistant grounded in the site's own content.
// Uses the Gemini API when GEMINI_API_KEY is set in Netlify; otherwise falls back to keyword answers.
// Privacy: nothing is stored; the system prompt forbids collecting children's data or giving clinical advice.
import { ORG, PROGRAMS } from '../../src/data/site';

const SITE_FACTS = `
${ORG.legalName} is a 501(c)(3) nonprofit in Miami, FL (${ORG.address.street}, ${ORG.address.city}, ${ORG.address.region} ${ORG.address.zip}).
EIN ${ORG.ein}. Florida registration ${ORG.floridaReg}. Email ${ORG.email}. Phone ${ORG.phoneDisplay}.
Founded in 2025 (Florida not-for-profit corporation, IRS 501(c)(3) public charity). Mission: no child should be defined by their challenges; advance educational access for children and families. Impact so far: more than 3 families formally supported. The therapy program starts January 2027 for about 20 children. Insurance covers therapy only partially, so families pay much of the cost; donations help close that gap.
Programs:
${PROGRAMS.map((p) => `- ${p.title.en} / ${p.title.es}: ${p.summary.en}`).join('\n')}
Ways to give: one-time or monthly gift on the Donate page (/en/donate/ or /es/donate/), PayPal, Give Miami Day in November,
corporate partnerships and sponsorships, gifts in honor or memory, in-kind donations (equipment, materials, professional services).
Donations are tax-deductible to the fullest extent permitted by law.
Families seeking support should email ${ORG.email} or call ${ORG.phoneDisplay}.
`;

const SYSTEM = `You are "Journey Guide", the friendly assistant of ${ORG.name}.
Answer ONLY from the facts below. If the answer is not there, say you don't know and give the email and phone.
Reply in the user's language (English or Spanish), in 2 to 4 short sentences, warm and plain.
Never ask for or store names, diagnoses, or any personal, medical or school information about a child. If the user shares it, gently tell them not to and point them to the email.
Never give medical, therapeutic, legal or tax advice. Never invent numbers, costs or outcomes.
When someone wants to help, suggest the Donate page and monthly giving. When a family needs help, point to the matching program and the contact email.
FACTS:
${SITE_FACTS}`;

const fallback = (q: string, lang: 'en' | 'es') => {
  const s = q.toLowerCase();
  const es = lang === 'es';
  if (/don|give|gift|ayud|aport|paypal|month|mensual/.test(s))
    return es
      ? 'Puedes donar una vez o cada mes en nuestra página Donar (/es/donate/). Las donaciones son deducibles de impuestos. ¡Gracias!'
      : 'You can give once or monthly on our Donate page (/en/donate/). Gifts are tax-deductible. Thank you!';
  if (/therap|terap|school|escuel|beca|scholar|music|músic|famil/.test(s))
    return es
      ? `Tenemos becas suplementarias, ayudas para terapias, musicoterapia, talleres para padres y más. Mira la página Programas o escríbenos a ${ORG.email}.`
      : `We offer supplemental scholarships, therapy grants, music therapy, parent workshops and more. See our Programs page or email ${ORG.email}.`;
  return es
    ? `Con gusto te ayudamos. Escríbenos a ${ORG.email} o llama al ${ORG.phoneDisplay}.`
    : `We're happy to help. Email ${ORG.email} or call ${ORG.phoneDisplay}.`;
};

export default async (req: Request) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  let body: any;
  try { body = await req.json(); } catch { return Response.json({ answer: 'Bad request' }, { status: 400 }); }
  const q = String(body.q ?? '').slice(0, 500);
  const lang = body.lang === 'es' ? 'es' : 'en';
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
