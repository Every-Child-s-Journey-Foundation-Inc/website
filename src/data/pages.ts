// Copy for the About, Contact, Privacy and Terms pages in all three languages.
// Mission and vision are adapted from the foundation's current website (Dec 2026).
// Legal pages adapt the current site's policy (effective Nov 11, 2025) to the new site's tools.
// They are plain-language drafts, not legal advice: the foundation should have them reviewed.
import type { Lang } from './site';

export const LEGAL_UPDATED = { en: 'December 6, 2026', es: '6 de diciembre de 2026', pt: '6 de dezembro de 2026' };

export const ABOUT: Record<Lang, any> = {
  en: {
    title: 'About us',
    desc: "Every Child's Journey Foundation is a Miami 501(c)(3) founded in 2025 to give children with unique abilities and children facing hardship the therapy, education and care they need.",
    lead: 'We believe no child should be defined by their challenges.',
    storyTitle: 'Our story',
    story: [
      'Every Child’s Journey Foundation was born from love for children who experience the world differently, for the families who work every day to help them thrive, and from the belief that a community can open doors.',
      'It started as a wish to help a few children. We saw children who struggled in traditional schools, families who could not afford the therapies their children needed, and parents lost in complex educational and therapeutic systems. Those moments are why we exist.',
      'We were incorporated in Florida in September 2025 and recognized by the IRS as a 501(c)(3) public charity. We have already formally supported more than 3 families, and in January 2027 we launch our therapy program for about 20 children.',
    ],
    missionTitle: 'Mission',
    mission: 'To empower children with unique abilities, learning differences or financial hardship by providing education, therapy and essential care, working alongside families, schools and communities so that every child is seen, supported and able to thrive.',
    visionTitle: 'Vision',
    vision: 'A world where every child can reach their fullest potential regardless of ability or circumstance: families are empowered, schools are equipped to teach all learners, and communities build compassion, inclusion and hope. A world where no child’s journey is defined by barriers.',
    goalsTitle: 'Our goals',
    goals: [
      ['Launch the therapy program', 'Starting January 2027, about 20 children receive psychology, occupational, speech, physical therapy, ABA and social-emotional support.'],
      ['Close the insurance gap', 'Insurance covers only part of therapy. We help families with the costs they would otherwise pay out of pocket.'],
      ['Walk with families', 'Parent workshops and guidance so families can navigate schools and therapy systems with confidence.'],
      ['Open doors to learning', 'Scholarships, enrichment, music and learning technology for children who need a different path.'],
      ['Partner with schools', 'Resources and training for schools and agencies committed to individualized education.'],
      ['Be fully transparent', 'CPA-reviewed financials, quarterly board reviews and a yearly impact report.'],
    ],
    valuesTitle: 'Our values',
    values: [
      ['Every child is unique', 'We start from each child’s strengths, not their diagnosis.'],
      ['Families first', 'Parents are partners and experts on their own children.'],
      ['Inclusion', 'Every learner belongs, in school and in the community.'],
      ['Trust', 'We protect children’s privacy and are open about how we use every dollar.'],
    ],
    teamTitle: 'Board of directors',
    team: [['Leondina Tirri', 'President'], ['Melissa Pino', 'Treasurer'], ['Ingrid Montilla', 'Secretary']],
    legalTitle: 'Legal information',
    legal: [
      'Every Child’s Journey Foundation, Inc. · Florida not-for-profit corporation N25000012179',
      'IRS 501(c)(3) public charity · EIN 39-4355181 · Donations are tax-deductible',
      'Florida charitable registration CH80469',
    ],
    brandTitle: 'Our brand',
    brandIntro: 'Our logo shows a child reaching for a star, surrounded by the path of their own journey. Please use it as shown, with space around it.',
    brandColors: 'Colors',
    brandType: 'Typography',
    brandTypeBody: 'Clean, rounded sans-serif. Headings bold, body text regular.',
    brandVoice: 'Voice',
    brandVoiceBody: 'Warm, hopeful and plain. We talk about children’s strengths and journeys, never define them by a label, and never share a child’s story without consent.',
    brandDownload: 'Download the logo (PNG)',
    cta: 'Join the journey',
  },
  es: {
    title: 'Nosotros',
    desc: "Every Child's Journey Foundation es una 501(c)(3) de Miami creada en 2025 para dar a niños con habilidades únicas o en dificultades la terapia, educación y cuidado que necesitan.",
    lead: 'Creemos que ningún niño debe ser definido por sus desafíos.',
    storyTitle: 'Nuestra historia',
    story: [
      'Every Child’s Journey Foundation nació del amor por los niños que viven el mundo de otra manera, por las familias que trabajan cada día para ayudarlos a prosperar, y de la convicción de que una comunidad puede abrir puertas.',
      'Empezó como el deseo de ayudar a unos pocos niños. Vimos niños con dificultades en escuelas tradicionales, familias que no podían pagar las terapias que sus hijos necesitaban y padres perdidos en sistemas educativos y terapéuticos complejos. Por esos momentos existimos.',
      'Nos constituimos en Florida en septiembre de 2025 y el IRS nos reconoció como organización benéfica pública 501(c)(3). Ya hemos apoyado formalmente a más de 3 familias, y en enero de 2027 iniciamos nuestro programa de terapias para unos 20 niños.',
    ],
    missionTitle: 'Misión',
    mission: 'Empoderar a niños con habilidades únicas, diferencias de aprendizaje o dificultades económicas brindándoles educación, terapia y cuidado esencial, trabajando junto a familias, escuelas y comunidades para que cada niño sea visto, apoyado y pueda prosperar.',
    visionTitle: 'Visión',
    vision: 'Un mundo donde cada niño pueda alcanzar su máximo potencial sin importar su capacidad o sus circunstancias: familias empoderadas, escuelas preparadas para enseñar a todos y comunidades que construyen compasión, inclusión y esperanza. Un mundo donde el camino de ningún niño esté definido por barreras.',
    goalsTitle: 'Nuestros objetivos',
    goals: [
      ['Lanzar el programa de terapias', 'Desde enero de 2027, unos 20 niños reciben psicología, terapia ocupacional, de lenguaje, física, ABA y apoyo socioemocional.'],
      ['Cerrar la brecha del seguro', 'El seguro cubre solo una parte de la terapia. Ayudamos a las familias con lo que tendrían que pagar de su bolsillo.'],
      ['Acompañar a las familias', 'Talleres y orientación para que las familias se muevan con confianza en las escuelas y los sistemas de terapia.'],
      ['Abrir puertas al aprendizaje', 'Becas, enriquecimiento, música y tecnología para niños que necesitan un camino diferente.'],
      ['Aliarnos con escuelas', 'Recursos y capacitación para escuelas y organizaciones comprometidas con la educación individualizada.'],
      ['Total transparencia', 'Finanzas revisadas por un contador público, revisión trimestral de la junta e informe anual de impacto.'],
    ],
    valuesTitle: 'Nuestros valores',
    values: [
      ['Cada niño es único', 'Partimos de las fortalezas de cada niño, no de su diagnóstico.'],
      ['Primero las familias', 'Los padres son nuestros aliados y quienes mejor conocen a sus hijos.'],
      ['Inclusión', 'Todos los niños pertenecen, en la escuela y en la comunidad.'],
      ['Confianza', 'Protegemos la privacidad de los niños y mostramos cómo usamos cada dólar.'],
    ],
    teamTitle: 'Junta directiva',
    team: [['Leondina Tirri', 'Presidenta'], ['Melissa Pino', 'Tesorera'], ['Ingrid Montilla', 'Secretaria']],
    legalTitle: 'Información legal',
    legal: [
      'Every Child’s Journey Foundation, Inc. · Corporación sin fines de lucro de Florida N25000012179',
      'Organización benéfica pública 501(c)(3) del IRS · EIN 39-4355181 · Donaciones deducibles de impuestos',
      'Registro de organizaciones benéficas de Florida CH80469',
    ],
    brandTitle: 'Nuestra marca',
    brandIntro: 'Nuestro logo muestra a un niño que alcanza una estrella, rodeado por el camino de su propio viaje. Úsalo tal como se muestra, con espacio a su alrededor.',
    brandColors: 'Colores',
    brandType: 'Tipografía',
    brandTypeBody: 'Sans-serif limpia y redondeada. Títulos en negrita, texto en peso regular.',
    brandVoice: 'Tono',
    brandVoiceBody: 'Cálido, esperanzador y sencillo. Hablamos de las fortalezas y el camino de cada niño, nunca lo definimos por una etiqueta y nunca compartimos su historia sin consentimiento.',
    brandDownload: 'Descargar el logo (PNG)',
    cta: 'Únete al viaje',
  },
  pt: {
    title: 'Quem somos',
    desc: "A Every Child's Journey Foundation é uma 501(c)(3) de Miami criada em 2025 para dar a crianças com habilidades únicas ou em dificuldade a terapia, educação e cuidado de que precisam.",
    lead: 'Acreditamos que nenhuma criança deve ser definida pelos seus desafios.',
    storyTitle: 'Nossa história',
    story: [
      'A Every Child’s Journey Foundation nasceu do amor pelas crianças que vivem o mundo de outra forma, pelas famílias que trabalham todos os dias para ajudá-las a prosperar, e da convicção de que uma comunidade pode abrir portas.',
      'Começou como o desejo de ajudar algumas crianças. Vimos crianças com dificuldades em escolas tradicionais, famílias que não podiam pagar as terapias de que seus filhos precisavam e pais perdidos em sistemas educacionais e terapêuticos complexos. É por esses momentos que existimos.',
      'Fomos constituídos na Flórida em setembro de 2025 e reconhecidos pelo IRS como instituição de caridade pública 501(c)(3). Já apoiamos formalmente mais de 3 famílias, e em janeiro de 2027 começamos nosso programa de terapias para cerca de 20 crianças.',
    ],
    missionTitle: 'Missão',
    mission: 'Empoderar crianças com habilidades únicas, diferenças de aprendizagem ou dificuldades financeiras, oferecendo educação, terapia e cuidado essencial, trabalhando junto com famílias, escolas e comunidades para que cada criança seja vista, apoiada e possa prosperar.',
    visionTitle: 'Visão',
    vision: 'Um mundo onde toda criança possa alcançar seu pleno potencial, independentemente de sua capacidade ou circunstância: famílias fortalecidas, escolas preparadas para ensinar a todos e comunidades que constroem compaixão, inclusão e esperança. Um mundo onde o caminho de nenhuma criança seja definido por barreiras.',
    goalsTitle: 'Nossos objetivos',
    goals: [
      ['Lançar o programa de terapias', 'A partir de janeiro de 2027, cerca de 20 crianças recebem psicologia, terapia ocupacional, fonoaudiologia, fisioterapia, ABA e apoio socioemocional.'],
      ['Fechar a lacuna do seguro', 'O seguro cobre só uma parte da terapia. Ajudamos as famílias com o que pagariam do próprio bolso.'],
      ['Caminhar com as famílias', 'Oficinas e orientação para que as famílias naveguem com confiança pelas escolas e sistemas de terapia.'],
      ['Abrir portas para o aprendizado', 'Bolsas, enriquecimento, música e tecnologia para crianças que precisam de um caminho diferente.'],
      ['Parceria com escolas', 'Recursos e capacitação para escolas e organizações comprometidas com a educação individualizada.'],
      ['Transparência total', 'Finanças revisadas por contador público, revisão trimestral do conselho e relatório anual de impacto.'],
    ],
    valuesTitle: 'Nossos valores',
    values: [
      ['Cada criança é única', 'Partimos dos pontos fortes de cada criança, não do seu diagnóstico.'],
      ['Famílias em primeiro lugar', 'Os pais são nossos parceiros e quem melhor conhece seus filhos.'],
      ['Inclusão', 'Toda criança pertence, na escola e na comunidade.'],
      ['Confiança', 'Protegemos a privacidade das crianças e mostramos como usamos cada dólar.'],
    ],
    teamTitle: 'Conselho diretor',
    team: [['Leondina Tirri', 'Presidente'], ['Melissa Pino', 'Tesoureira'], ['Ingrid Montilla', 'Secretária']],
    legalTitle: 'Informações legais',
    legal: [
      'Every Child’s Journey Foundation, Inc. · Corporação sem fins lucrativos da Flórida N25000012179',
      'Instituição de caridade pública 501(c)(3) do IRS · EIN 39-4355181 · Doações dedutíveis de impostos nos EUA',
      'Registro de instituições de caridade da Flórida CH80469',
    ],
    brandTitle: 'Nossa marca',
    brandIntro: 'Nosso logotipo mostra uma criança alcançando uma estrela, cercada pelo caminho da sua própria jornada. Use-o como mostrado, com espaço ao redor.',
    brandColors: 'Cores',
    brandType: 'Tipografia',
    brandTypeBody: 'Sans-serif limpa e arredondada. Títulos em negrito, texto em peso regular.',
    brandVoice: 'Tom de voz',
    brandVoiceBody: 'Acolhedor, esperançoso e simples. Falamos dos pontos fortes e da jornada de cada criança, nunca a definimos por um rótulo e nunca compartilhamos sua história sem consentimento.',
    brandDownload: 'Baixar o logotipo (PNG)',
    cta: 'Junte-se à jornada',
  },
};

export const CONTACT: Record<Lang, any> = {
  en: {
    title: 'Contact us',
    desc: "Contact Every Child's Journey Foundation in Miami: email, phone, address and a contact form for families, donors, volunteers and partners.",
    lead: 'Families, donors, volunteers, schools and companies: we would love to hear from you. We reply within 2 business days.',
    name: 'Your name', email: 'Email', phone: 'Phone (optional)', reason: 'How can we help?',
    reasons: ['I’m a family looking for support', 'I want to donate', 'I want to volunteer', 'School or agency partnership', 'Corporate partnership or sponsorship', 'Media', 'Other'],
    message: 'Message', send: 'Send message',
    privacyNote: 'Please do not include medical or diagnostic information about a child in this form. We will contact you to talk privately.',
    consent: 'I agree to the',
    details: 'Contact details', address: 'Address', map: 'Open in Google Maps', follow: 'Follow us',
    sent: 'Thank you! Your message was sent. We will reply soon.',
  },
  es: {
    title: 'Contacto',
    desc: "Contacta a Every Child's Journey Foundation en Miami: correo, teléfono, dirección y formulario para familias, donantes, voluntarios y aliados.",
    lead: 'Familias, donantes, voluntarios, escuelas y empresas: nos encantará saber de ustedes. Respondemos en un máximo de 2 días hábiles.',
    name: 'Tu nombre', email: 'Correo electrónico', phone: 'Teléfono (opcional)', reason: '¿En qué podemos ayudarte?',
    reasons: ['Soy una familia y busco apoyo', 'Quiero donar', 'Quiero ser voluntario', 'Alianza con escuela u organización', 'Alianza o patrocinio empresarial', 'Prensa', 'Otro'],
    message: 'Mensaje', send: 'Enviar mensaje',
    privacyNote: 'Por favor no incluyas información médica ni diagnósticos de un niño en este formulario. Te contactaremos para hablar en privado.',
    consent: 'Acepto la',
    details: 'Datos de contacto', address: 'Dirección', map: 'Abrir en Google Maps', follow: 'Síguenos',
    sent: '¡Gracias! Tu mensaje fue enviado. Te responderemos pronto.',
  },
  pt: {
    title: 'Contato',
    desc: "Fale com a Every Child's Journey Foundation em Miami: e-mail, telefone, endereço e formulário para famílias, doadores, voluntários e parceiros.",
    lead: 'Famílias, doadores, voluntários, escolas e empresas: queremos ouvir você. Respondemos em até 2 dias úteis.',
    name: 'Seu nome', email: 'E-mail', phone: 'Telefone (opcional)', reason: 'Como podemos ajudar?',
    reasons: ['Sou uma família buscando apoio', 'Quero doar', 'Quero ser voluntário', 'Parceria com escola ou organização', 'Parceria ou patrocínio empresarial', 'Imprensa', 'Outro'],
    message: 'Mensagem', send: 'Enviar mensagem',
    privacyNote: 'Por favor, não inclua informações médicas ou diagnósticos de uma criança neste formulário. Entraremos em contato para conversar em particular.',
    consent: 'Concordo com a',
    details: 'Dados de contato', address: 'Endereço', map: 'Abrir no Google Maps', follow: 'Siga-nos',
    sent: 'Obrigado! Sua mensagem foi enviada. Responderemos em breve.',
  },
};

type Section = [string, string[]];

export const PRIVACY: Record<Lang, { title: string; desc: string; intro: string; sections: Section[] }> = {
  en: {
    title: 'Privacy policy',
    desc: "How Every Child's Journey Foundation collects, uses and protects your information.",
    intro: 'Every Child’s Journey Foundation, Inc. (“ECJF”, “we”) respects your privacy. This policy explains what we collect on everychildsjourney.org, why, and your choices.',
    sections: [
      ['Information we collect', [
        'Information you give us: your name, email, phone, mailing address and message when you contact us, subscribe to our newsletter or volunteer.',
        'Donations: when you donate, our payment processors (Stripe, or PayPal if you choose it) collect your payment details. We receive your name, email, amount and date. We never see or store your full card or bank details.',
        'Automatic information: like most websites, we collect your IP address, browser type, device, pages visited and how you arrived, using Google Tag Manager, Google Analytics and the Meta Pixel. This helps us improve the site and measure our Google Ad Grants and Facebook/Instagram campaigns.',
      ]],
      ['AI assistant (Journey Guide)', [
        'Questions you type in our AI assistant are sent to Google’s Gemini service to create an answer. We do not store these conversations or link them to your identity.',
        'Please do not type personal, medical or school information about a child. The assistant is for general information only.',
      ]],
      ['How we use information', [
        'To process and acknowledge donations and send tax receipts; to reply to you; to send news about our programs if you subscribe; to improve the website; and to meet legal and accounting obligations.',
      ]],
      ['How we share information', [
        'We never sell, rent or trade your personal information.',
        'We share only what is needed with service providers that help us operate: payment processing (Stripe and PayPal), website hosting and forms (Netlify), analytics (Google), and email. They may use it only to provide their service to us.',
        'We may disclose information if required by law. We honor requests to remain anonymous in any public donor recognition.',
      ]],
      ['Cookies', [
        'We use cookies for analytics. You can block or delete cookies in your browser settings; the site will still work. We do not use advertising cookies for personalized ads.',
      ]],
      ['Children’s privacy', [
        'This website is meant for adults. We do not knowingly collect information online from children under 13. If you believe a child sent us information, contact us and we will delete it.',
        'Information about the children and families in our programs is handled separately, kept confidential, and shared only with written consent of a parent or guardian.',
      ]],
      ['Your choices', [
        'You can ask us to see, correct or delete your information, unsubscribe from emails at any time using the link in each email, or ask us to stop sharing your information with a service provider where possible.',
      ]],
      ['Security and retention', [
        'The whole site uses HTTPS. We keep donation records as long as tax and accounting law requires, and other information only as long as needed.',
      ]],
      ['Contact and changes', [
        'Questions: contact@everychildsjourney.org · (305) 400-1640 · 3210 SW 65th Ave, Miami, FL 33155.',
        'We may update this policy and will post the new date on this page.',
      ]],
    ],
  },
  es: {
    title: 'Política de privacidad',
    desc: "Cómo Every Child's Journey Foundation recopila, usa y protege tu información.",
    intro: 'Every Child’s Journey Foundation, Inc. (“ECJF”, “nosotros”) respeta tu privacidad. Esta política explica qué información recopilamos en everychildsjourney.org, para qué la usamos y qué opciones tienes.',
    sections: [
      ['Información que recopilamos', [
        'Información que nos das: tu nombre, correo, teléfono, dirección y mensaje cuando nos contactas, te suscribes al boletín o te ofreces como voluntario.',
        'Donaciones: cuando donas, nuestros procesadores de pagos (Stripe, o PayPal si lo eliges) reciben tus datos de pago. Nosotros recibimos tu nombre, correo, monto y fecha. Nunca vemos ni guardamos los datos completos de tu tarjeta o cuenta bancaria.',
        'Información automática: como la mayoría de los sitios, recopilamos tu dirección IP, navegador, dispositivo, páginas visitadas y cómo llegaste, mediante Google Tag Manager, Google Analytics y el Píxel de Meta. Esto nos ayuda a mejorar el sitio y medir nuestras campañas de Google Ad Grants y de Facebook/Instagram.',
      ]],
      ['Asistente de IA (Journey Guide)', [
        'Las preguntas que escribes en nuestro asistente se envían al servicio Gemini de Google para generar una respuesta. No guardamos estas conversaciones ni las vinculamos a tu identidad.',
        'No escribas información personal, médica o escolar de un niño. El asistente es solo para información general.',
      ]],
      ['Cómo usamos la información', [
        'Para procesar y agradecer donaciones y enviar recibos fiscales; responderte; enviarte noticias de nuestros programas si te suscribes; mejorar el sitio; y cumplir obligaciones legales y contables.',
      ]],
      ['Cómo compartimos la información', [
        'Nunca vendemos, alquilamos ni intercambiamos tu información personal.',
        'Compartimos solo lo necesario con proveedores que nos ayudan a operar: pagos (Stripe y PayPal), alojamiento web y formularios (Netlify), analítica (Google) y correo. Solo pueden usarla para prestarnos su servicio.',
        'Podemos revelar información si la ley lo exige. Respetamos el deseo de anonimato en cualquier reconocimiento público a donantes.',
      ]],
      ['Cookies', [
        'Usamos cookies de analítica. Puedes bloquearlas o borrarlas en tu navegador y el sitio seguirá funcionando. No usamos cookies de publicidad personalizada.',
      ]],
      ['Privacidad de los niños', [
        'Este sitio está dirigido a adultos. No recopilamos a sabiendas información en línea de menores de 13 años. Si crees que un niño nos envió información, contáctanos y la borraremos.',
        'La información de los niños y familias de nuestros programas se maneja aparte, de forma confidencial, y solo se comparte con el consentimiento por escrito del padre, madre o tutor.',
      ]],
      ['Tus opciones', [
        'Puedes pedirnos ver, corregir o borrar tu información, darte de baja de los correos en cualquier momento con el enlace de cada correo, o pedirnos que dejemos de compartir tu información con un proveedor cuando sea posible.',
      ]],
      ['Seguridad y conservación', [
        'Todo el sitio usa HTTPS. Conservamos los registros de donaciones el tiempo que exigen las leyes fiscales y contables, y el resto de la información solo el tiempo necesario.',
      ]],
      ['Contacto y cambios', [
        'Preguntas: contact@everychildsjourney.org · (305) 400-1640 · 3210 SW 65th Ave, Miami, FL 33155.',
        'Podemos actualizar esta política y publicaremos la nueva fecha en esta página.',
      ]],
    ],
  },
  pt: {
    title: 'Política de privacidade',
    desc: "Como a Every Child's Journey Foundation coleta, usa e protege suas informações.",
    intro: 'A Every Child’s Journey Foundation, Inc. (“ECJF”, “nós”) respeita sua privacidade. Esta política explica o que coletamos em everychildsjourney.org, por quê, e quais são suas opções.',
    sections: [
      ['Informações que coletamos', [
        'Informações que você nos dá: nome, e-mail, telefone, endereço e mensagem quando você entra em contato, assina a newsletter ou se oferece como voluntário.',
        'Doações: quando você doa, nossos processadores de pagamento (Stripe, ou PayPal se você escolher) recebem seus dados de pagamento. Nós recebemos seu nome, e-mail, valor e data. Nunca vemos nem armazenamos os dados completos do seu cartão ou conta bancária.',
        'Informações automáticas: como a maioria dos sites, coletamos seu endereço IP, navegador, dispositivo, páginas visitadas e como você chegou, usando o Google Tag Manager, o Google Analytics e o Pixel da Meta. Isso nos ajuda a melhorar o site e medir nossas campanhas do Google Ad Grants e do Facebook/Instagram.',
      ]],
      ['Assistente de IA (Journey Guide)', [
        'As perguntas que você digita no nosso assistente são enviadas ao serviço Gemini do Google para gerar uma resposta. Não armazenamos essas conversas nem as vinculamos à sua identidade.',
        'Não digite informações pessoais, médicas ou escolares de uma criança. O assistente é apenas para informações gerais.',
      ]],
      ['Como usamos as informações', [
        'Para processar e agradecer doações e enviar recibos fiscais; responder a você; enviar notícias dos nossos programas se você assinar; melhorar o site; e cumprir obrigações legais e contábeis.',
      ]],
      ['Como compartilhamos as informações', [
        'Nunca vendemos, alugamos ou trocamos suas informações pessoais.',
        'Compartilhamos apenas o necessário com fornecedores que nos ajudam a operar: pagamentos (Stripe e PayPal), hospedagem e formulários (Netlify), análise (Google) e e-mail. Eles só podem usá-las para nos prestar o serviço.',
        'Podemos divulgar informações se a lei exigir. Respeitamos pedidos de anonimato em qualquer reconhecimento público de doadores.',
      ]],
      ['Cookies', [
        'Usamos cookies de análise. Você pode bloqueá-los ou apagá-los no navegador e o site continuará funcionando. Não usamos cookies de publicidade personalizada.',
      ]],
      ['Privacidade das crianças', [
        'Este site é destinado a adultos. Não coletamos intencionalmente informações on-line de menores de 13 anos. Se você acredita que uma criança nos enviou informações, fale conosco e as apagaremos.',
        'As informações das crianças e famílias dos nossos programas são tratadas separadamente, de forma confidencial, e só são compartilhadas com o consentimento por escrito dos pais ou responsáveis.',
      ]],
      ['Suas opções', [
        'Você pode pedir para ver, corrigir ou apagar suas informações, cancelar a inscrição dos e-mails a qualquer momento pelo link em cada e-mail, ou pedir que deixemos de compartilhar suas informações com um fornecedor quando possível.',
      ]],
      ['Segurança e retenção', [
        'Todo o site usa HTTPS. Guardamos registros de doações pelo tempo exigido pelas leis fiscais e contábeis, e as demais informações apenas pelo tempo necessário.',
      ]],
      ['Contato e alterações', [
        'Dúvidas: contact@everychildsjourney.org · (305) 400-1640 · 3210 SW 65th Ave, Miami, FL 33155.',
        'Podemos atualizar esta política e publicaremos a nova data nesta página.',
      ]],
    ],
  },
};

export const TERMS: Record<Lang, { title: string; desc: string; intro: string; sections: Section[] }> = {
  en: {
    title: 'Terms and conditions',
    desc: "Terms of use for the Every Child's Journey Foundation website, donations and content.",
    intro: 'By using everychildsjourney.org you agree to these terms. If you do not agree, please do not use the site.',
    sections: [
      ['Use of the website', ['You may use this site for lawful purposes related to our mission. You may not try to access it without authorization, upload harmful content, or disrupt it. We may restrict access for anyone who breaks these rules.']],
      ['Donations', [
        'Every Child’s Journey Foundation, Inc. is a 501(c)(3) public charity (EIN 39-4355181). Donations are tax-deductible to the fullest extent permitted by law. You will receive a receipt by email.',
        'Gifts directed to a program are used for that program. If a program is fully funded or changes, the board may use the gift where it is needed most within our mission.',
        'Monthly gifts can be changed or cancelled at any time by contacting us, or through PayPal if you gave there.',
        'If you made a donation by mistake, contact us within 30 days and we will review a refund. Refunds may change the tax deductibility of your gift.',
      ]],
      ['Content and trademarks', [
        'Text, images, illustrations, logos and videos on this site belong to the foundation unless otherwise noted. You may view, download and share them for personal, educational or nonprofit use if you do not change them and you credit the foundation. Commercial use requires our written permission.',
        'Our name, logo and taglines may not be used to suggest a partnership or endorsement without written permission.',
      ]],
      ['Links', ['You may link to our site in a way that is fair and does not suggest an endorsement we have not given. Links from our site to other sites (such as Stripe, PayPal, Candid or social networks) are provided for convenience; we are not responsible for their content.']],
      ['Copyright claims', ['If you believe content on our site infringes your copyright, write to contact@everychildsjourney.org with the details required by the U.S. Digital Millennium Copyright Act (DMCA).']],
      ['Disclaimer', ['Information on this site, including answers from our AI assistant, is general and educational. It is not medical, therapeutic, legal or tax advice. The site is provided “as is” and you use it at your own risk.']],
      ['Governing law', ['These terms are governed by the laws of the State of Florida. Any dispute will be handled in the courts of Miami-Dade County, Florida.']],
      ['Florida registration', ['A copy of the official registration and financial information may be obtained from the Florida Division of Consumer Services (registration No. CH80469) by calling toll-free 1-800-435-7352 within the state. Registration does not imply endorsement, approval, or recommendation by the state.']],
      ['Contact', ['contact@everychildsjourney.org · (305) 400-1640 · 3210 SW 65th Ave, Miami, FL 33155.']],
    ],
  },
  es: {
    title: 'Términos y condiciones',
    desc: "Términos de uso del sitio web, las donaciones y el contenido de Every Child's Journey Foundation.",
    intro: 'Al usar everychildsjourney.org aceptas estos términos. Si no estás de acuerdo, por favor no uses el sitio.',
    sections: [
      ['Uso del sitio', ['Puedes usar este sitio con fines legales relacionados con nuestra misión. No puedes intentar acceder sin autorización, subir contenido dañino ni interrumpir su funcionamiento. Podemos restringir el acceso a quien incumpla estas reglas.']],
      ['Donaciones', [
        'Every Child’s Journey Foundation, Inc. es una organización benéfica pública 501(c)(3) (EIN 39-4355181). Las donaciones son deducibles de impuestos en la medida máxima que permita la ley. Recibirás un recibo por correo.',
        'Las donaciones destinadas a un programa se usan en ese programa. Si un programa ya está totalmente financiado o cambia, la junta puede usar la donación donde más se necesite dentro de nuestra misión.',
        'Las donaciones mensuales se pueden cambiar o cancelar en cualquier momento contactándonos, o desde PayPal si donaste por ahí.',
        'Si hiciste una donación por error, contáctanos dentro de 30 días y revisaremos un reembolso. Un reembolso puede cambiar la deducibilidad fiscal de tu donación.',
      ]],
      ['Contenido y marcas', [
        'Los textos, imágenes, ilustraciones, logos y videos de este sitio pertenecen a la fundación salvo que se indique lo contrario. Puedes verlos, descargarlos y compartirlos para uso personal, educativo o sin fines de lucro si no los modificas y das crédito a la fundación. El uso comercial requiere nuestro permiso por escrito.',
        'Nuestro nombre, logo y lemas no pueden usarse para sugerir una alianza o un aval sin permiso por escrito.',
      ]],
      ['Enlaces', ['Puedes enlazar a nuestro sitio de forma justa y sin sugerir un aval que no hemos dado. Los enlaces desde nuestro sitio a otros (como PayPal, Candid o redes sociales) son para tu comodidad; no somos responsables de su contenido.']],
      ['Reclamos de derechos de autor', ['Si crees que algún contenido de nuestro sitio infringe tus derechos de autor, escribe a contact@everychildsjourney.org con los datos que exige la ley de derechos de autor de EE. UU. (DMCA).']],
      ['Aviso legal', ['La información de este sitio, incluidas las respuestas de nuestro asistente de IA, es general y educativa. No es asesoría médica, terapéutica, legal ni fiscal. El sitio se ofrece “tal cual” y lo usas bajo tu propio riesgo.']],
      ['Ley aplicable', ['Estos términos se rigen por las leyes del Estado de Florida. Cualquier disputa se resolverá en los tribunales del condado de Miami-Dade, Florida.']],
      ['Registro en Florida', ['Puede obtener una copia del registro oficial y la información financiera en la División de Servicios al Consumidor de Florida (registro n.º CH80469) llamando gratis al 1-800-435-7352 dentro del estado. El registro no implica aval, aprobación ni recomendación del estado.']],
      ['Contacto', ['contact@everychildsjourney.org · (305) 400-1640 · 3210 SW 65th Ave, Miami, FL 33155.']],
    ],
  },
  pt: {
    title: 'Termos e condições',
    desc: "Termos de uso do site, das doações e do conteúdo da Every Child's Journey Foundation.",
    intro: 'Ao usar everychildsjourney.org, você aceita estes termos. Se não concordar, por favor não use o site.',
    sections: [
      ['Uso do site', ['Você pode usar este site para fins legais relacionados à nossa missão. Não é permitido tentar acessá-lo sem autorização, enviar conteúdo prejudicial ou interromper seu funcionamento. Podemos restringir o acesso de quem descumprir essas regras.']],
      ['Doações', [
        'A Every Child’s Journey Foundation, Inc. é uma instituição de caridade pública 501(c)(3) (EIN 39-4355181). As doações são dedutíveis de impostos nos EUA na medida máxima permitida por lei. Você receberá um recibo por e-mail.',
        'Doações destinadas a um programa são usadas nesse programa. Se um programa já estiver totalmente financiado ou mudar, o conselho pode usar a doação onde for mais necessária dentro da nossa missão.',
        'Doações mensais podem ser alteradas ou canceladas a qualquer momento falando conosco, ou pelo PayPal se você doou por lá.',
        'Se você fez uma doação por engano, fale conosco em até 30 dias e analisaremos um reembolso. Um reembolso pode alterar a dedutibilidade fiscal da sua doação.',
      ]],
      ['Conteúdo e marcas', [
        'Textos, imagens, ilustrações, logotipos e vídeos deste site pertencem à fundação, salvo indicação em contrário. Você pode vê-los, baixá-los e compartilhá-los para uso pessoal, educacional ou sem fins lucrativos, sem alterá-los e dando crédito à fundação. O uso comercial exige nossa permissão por escrito.',
        'Nosso nome, logotipo e slogans não podem ser usados para sugerir parceria ou endosso sem permissão por escrito.',
      ]],
      ['Links', ['Você pode criar links para o nosso site de forma justa e sem sugerir um endosso que não demos. Links do nosso site para outros (como PayPal, Candid ou redes sociais) são oferecidos por conveniência; não somos responsáveis pelo conteúdo deles.']],
      ['Reclamações de direitos autorais', ['Se você acredita que algum conteúdo do nosso site viola seus direitos autorais, escreva para contact@everychildsjourney.org com os dados exigidos pela lei de direitos autorais dos EUA (DMCA).']],
      ['Aviso legal', ['As informações deste site, incluindo as respostas do nosso assistente de IA, são gerais e educativas. Não são aconselhamento médico, terapêutico, jurídico ou fiscal. O site é oferecido “como está” e você o usa por sua conta e risco.']],
      ['Lei aplicável', ['Estes termos são regidos pelas leis do Estado da Flórida. Qualquer disputa será resolvida nos tribunais do condado de Miami-Dade, Flórida.']],
      ['Registro na Flórida', ['Uma cópia do registro oficial e das informações financeiras pode ser obtida na Divisão de Serviços ao Consumidor da Flórida (registro n.º CH80469), ligando gratuitamente para 1-800-435-7352 dentro do estado. O registro não implica endosso, aprovação ou recomendação do estado.']],
      ['Contato', ['contact@everychildsjourney.org · (305) 400-1640 · 3210 SW 65th Ave, Miami, FL 33155.']],
    ],
  },
};

export const LEGAL_LABELS = {
  en: { updated: 'Last updated', privacy: 'Privacy policy', terms: 'Terms and conditions', about: 'About us', contact: 'Contact' },
  es: { updated: 'Última actualización', privacy: 'Política de privacidad', terms: 'Términos y condiciones', about: 'Nosotros', contact: 'Contacto' },
  pt: { updated: 'Última atualização', privacy: 'Política de privacidade', terms: 'Termos e condições', about: 'Quem somos', contact: 'Contato' },
} as const;
