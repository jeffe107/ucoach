/* ============================================================
   PhD Europe Coaching — translations, theme, nav, form
   ============================================================ */

const TRANSLATIONS = {
  en: {
    'nav.services': 'Services',
    'nav.packages': 'Packages',
    'nav.process': 'Process',
    'nav.about': 'About',
    'nav.gallery': 'Gallery',
    'nav.faq': 'FAQ',
    'nav.cta': 'Book a call',

    'hero.sticker': '100+ admits since 2019',
    'hero.sticker2': 'Funded positions only',
    'hero.title1': 'GET YOUR',
    'hero.title2': 'PHD IN EUROPE',
    'hero.sub': '1-on-1 coaching & consulting to help you land a fully-funded PhD position in Europe. Applications, strategy, and a step-by-step roadmap — in English or Spanish.',
    'hero.cta1': 'Start your roadmap',
    'hero.cta2': 'See packages',

    'services.tag': 'What I offer',
    'services.title': 'SERVICES THAT GET<br>YOU <span class="hl">ACCEPTED</span>',
    'services.s1t': 'Application Strategy',
    'services.s1d': 'A personalized roadmap: which countries, which universities, which professors match your profile and goals.',
    'services.s2t': 'CV & Motivational Letter',
    'services.s2d': 'Europass-ready CV and a cover letter that actually gets read — tailored to European PhD conventions.',
    'services.s3t': 'Research Proposal',
    'services.s3d': 'Structuring and polishing your research proposal from an idea into a competitive, fundable document.',
    'services.s4t': 'Interview Coaching',
    'services.s4d': 'Mock interviews with live feedback so you walk in confident — in English, Spanish, or both.',
    'services.s5t': 'Funding & Scholarships',
    'services.s5d': 'Full-bright, DAAD, MSCA, and institutional grants — know every route to a funded seat, not just the obvious ones.',
    'services.s6t': 'Visa & Relocation',
    'services.s6d': 'Documents, deadlines, and practical steps so your arrival in Europe is smooth — not stressful.',

    'packages.tag': 'Pricing',
    'packages.title': 'PICK YOUR<br><span class="hl">PACKAGE</span>',
    'packages.popular': 'Most popular',
    'packages.p1n': 'Essential',
    'packages.p1price': '149',
    'packages.p1f1': 'Profile assessment (1h)',
    'packages.p1f2': 'CV / Europass review',
    'packages.p1f3': 'List of 5 targeted positions',
    'packages.p1f4': 'Email support for 7 days',
    'packages.p1cta': 'Get started',
    'packages.p2n': 'Pro',
    'packages.p2price': '449',
    'packages.p2f1': 'Everything in Essential',
    'packages.p2f2': '3x research proposal revisions',
    'packages.p2f3': '2x mock interviews',
    'packages.p2f4': 'Funding / scholarship strategy',
    'packages.p2f5': '30 days email support',
    'packages.p2cta': 'Go Pro',
    'packages.p3n': 'All-in',
    'packages.p3price': '899',
    'packages.p3f1': 'Everything in Pro',
    'packages.p3f2': 'Unlimited proposal revisions',
    'packages.p3f3': 'Priority matching to advisors',
    'packages.p3f4': 'Visa & relocation roadmap',
    'packages.p3f5': '90 days email support',
    'packages.p3cta': 'Get everything',
    'packages.note1': 'Price tiers in EUR. Custom & payment plans available.',
    'packages.note2': 'Book a free 15-min call first — no strings attached.',

    'process.tag': 'How it works',
    'process.title': 'THE <span class="hl">ROADMAP</span>',
    'process.s1t': 'Free discovery call',
    'process.s1d': '15 minutes. We map your profile, goals, and pick the right package.',
    'process.s2t': 'Strategy session',
    'process.s2d': 'Deep dive into your background. We build your personal application roadmap.',
    'process.s3t': 'Application materials',
    'process.s3d': 'CV, cover letters, and proposals shaped to European standards, reviewed together.',
    'process.s4t': 'Apply & interview',
    'process.s4d': 'We target positions, you apply, and we drill interviews until you\'re confident.',
    'process.s5t': 'Offer & relocation',
    'process.s5d': 'You accept the offer. I support the visa, admin, and relocation checklist.',

    'about.tag': 'About me',
    'about.title': 'I WAS WHERE<br>YOU ARE <span class="hl">NOW</span>',
    'about.p1': 'I moved to Europe from Latin America to pursue my own PhD. I\'ve been through the scholarship forms, the rejection emails, the language barriers — and the acceptance letter.',
    'about.p2': 'Today I coach and consult for students and professionals who want the same. I speak your language: English and Spanish.',
    'about.stat1': 'students coached',
    'about.stat2': 'admits to European unis',
    'about.stat3': 'funded placements',
    'about.photo': 'YOUR<br>FACE<br>HERE',
    'about.website': 'Visit my personal website',

    'test.tag': 'Testimonials',
    'test.title': 'RESULTS <span class="hl">SPEAK</span>',
    'test.q1': '"I went from zero ideas to a funded position in the Netherlands in five months. The proposal help was a game changer."',
    'test.a1': 'María, Mexico → Netherlands',
    'test.q2': '"The mock interviews were brutal — exactly what I needed. Walked into the real one calm and got the offer."',
    'test.a2': 'Carlos, Colombia → Spain',
    'test.q3': '"Clear strategy, honest feedback, and a coach who understood the Latin American context. Worth every euro."',
    'test.a3': 'Valentina, Argentina → Germany',

    'gallery.tag': 'Gallery',
    'gallery.title': 'THE <span class="hl">JOURNEY</span>',
    'gallery.note': 'Placeholder photos — I\'ll add my own images here soon.',

    'faq.tag': 'FAQ',
    'faq.title': 'GOOD<br><span class="hl">QUESTIONS</span>',
    'faq.q1': 'Do I need a master\'s degree to apply?',
    'faq.a1': 'Most European PhDs require a master\'s, but exceptions exist. We\'ll map your specific case in the discovery call.',
    'faq.q2': 'Are the sessions in English or Spanish?',
    'faq.a2': 'Whatever you prefer. Most of my clients are Latin American, so Spanish is the default — with all application documents prepared in English.',
    'faq.q3': 'How long does the process take?',
    'faq.a3': 'A typical timeline is 4–9 months from start to a funded offer. Some land one faster; some take longer depending on the field.',
    'faq.q4': 'What if I don\'t get an offer?',
    'faq.a4': 'With the All-in package I stay with you until you get a funded offer, with ongoing strategy revisions along the way.',

    'contact.tag': "Let's talk",
    'contact.title': 'READY TO<br>MOVE TO <span class="hl">EUROPE?</span>',
    'contact.sub': 'Book a free 15-minute call. Tell me where you want to go, and I\'ll tell you how to get there.',
    'contact.opt0': 'Choose a package…',
    'contact.opt1': 'Essential',
    'contact.opt2': 'Pro',
    'contact.opt3': 'All-in',
    'contact.submit': 'Request my free call',
    'contact.ok': "Thanks! I'll reply within 24 hours.",

    'footer.line': 'Coaching & consulting for future PhDs in Europe.',
    'footer.email': 'hello@phdeu.coach',
    'footer.ig': 'Instagram',
    'footer.li': 'LinkedIn',
  },

  es: {
    'nav.services': 'Servicios',
    'nav.packages': 'Paquetes',
    'nav.process': 'Proceso',
    'nav.about': 'Sobre mí',
    'nav.gallery': 'Galería',
    'nav.faq': 'FAQ',
    'nav.cta': 'Reserva una llamada',

    'hero.sticker': '+100 admitidos desde 2019',
    'hero.sticker2': 'Solo posiciones financiadas',
    'hero.title1': 'CONSIGUE TU',
    'hero.title2': 'DOCTORADO EN EUROPA',
    'hero.sub': 'Coaching y consultoría 1-a-1 para ayudarte a conseguir una posición de doctorado totalmente financiada en Europa. Aplicaciones, estrategia y una hoja de ruta paso a paso — en inglés o español.',
    'hero.cta1': 'Empieza tu hoja de ruta',
    'hero.cta2': 'Ver paquetes',

    'services.tag': 'Qué ofrezco',
    'services.title': 'SERVICIOS QUE TE<br>LLEVAN AL <span class="hl">SÍ</span>',
    'services.s1t': 'Estrategia de aplicación',
    'services.s1d': 'Una hoja de ruta personalizada: qué países, qué universidades, qué profesores encajan con tu perfil y tus metas.',
    'services.s2t': 'CV y carta de motivación',
    'services.s2d': 'CV listo para Europass y una carta que de verdad se lee — adaptada a las convenciones del doctorado europeo.',
    'services.s3t': 'Propuesta de investigación',
    'services.s3d': 'Estructurar y pulir tu propuesta de investigación desde una idea hasta un documento competitivo y financiable.',
    'services.s4t': 'Entrenamiento para entrevistas',
    'services.s4d': 'Entrevistas simuladas con retroalimentación en vivo para que entres con confianza — en inglés, español o ambos.',
    'services.s5t': 'Financiamiento y becas',
    'services.s5d': 'Full-bright, DAAD, MSCA y becas institucionales — conoce todas las rutas a un cupo financiado, no solo las obvias.',
    'services.s6t': 'Visa y reubicación',
    'services.s6d': 'Documentos, plazos y pasos prácticos para que tu llegada a Europa sea fluida — sin estrés.',

    'packages.tag': 'Precios',
    'packages.title': 'ELIGE TU<br><span class="hl">PAQUETE</span>',
    'packages.popular': 'El más popular',
    'packages.p1n': 'Esencial',
    'packages.p1price': '149',
    'packages.p1f1': 'Evaluación de perfil (1 h)',
    'packages.p1f2': 'Revisión de CV / Europass',
    'packages.p1f3': 'Lista de 5 posiciones dirigidas',
    'packages.p1f4': 'Soporte por correo por 7 días',
    'packages.p1cta': 'Empezar',
    'packages.p2n': 'Pro',
    'packages.p2price': '449',
    'packages.p2f1': 'Todo lo de Esencial',
    'packages.p2f2': '3 revisiones de propuesta de investigación',
    'packages.p2f3': '2 entrevistas simuladas',
    'packages.p2f4': 'Estrategia de financiamiento / becas',
    'packages.p2f5': 'Soporte por correo por 30 días',
    'packages.p2cta': 'Ir con Pro',
    'packages.p3n': 'Todo incluido',
    'packages.p3price': '899',
    'packages.p3f1': 'Todo lo de Pro',
    'packages.p3f2': 'Revisiones ilimitadas de propuesta',
    'packages.p3f3': 'Emparejamiento prioritario con asesores',
    'packages.p3f4': 'Hoja de ruta de visa y reubicación',
    'packages.p3f5': 'Soporte por correo por 90 días',
    'packages.p3cta': 'Llévatelo todo',
    'packages.note1': 'Precios en EUR. Planes personalizados y a plazos disponibles.',
    'packages.note2': 'Reserva primero una llamada gratuita de 15 min — sin compromiso.',

    'process.tag': 'Cómo funciona',
    'process.title': 'LA <span class="hl">HOJA DE RUTA</span>',
    'process.s1t': 'Llamada de descubrimiento gratuita',
    'process.s1d': '15 minutos. Mapeamos tu perfil, tus metas y elegimos el paquete correcto.',
    'process.s2t': 'Sesión de estrategia',
    'process.s2d': 'Análisis profundo de tu trayectoria. Construimos tu hoja de ruta personal de aplicación.',
    'process.s3t': 'Materiales de aplicación',
    'process.s3d': 'CV, cartas y propuestas ajustados a los estándares europeos, revisados juntos.',
    'process.s4t': 'Aplica y entrevista',
    'process.s4d': 'Apuntamos a posiciones, tú aplicas y practicamos entrevistas hasta que tengas confianza.',
    'process.s5t': 'Oferta y reubicación',
    'process.s5d': 'Aceptas la oferta. Te acompaño con la visa, trámites y el checklist de reubicación.',

    'about.tag': 'Sobre mí',
    'about.title': 'YO ESTUVE<br>DONDE TÚ ESTÁS <span class="hl">AHORA</span>',
    'about.p1': 'Me mudé a Europa desde Latinoamérica para hacer mi propio doctorado. Pasé por los formularios de beca, los correos de rechazo, las barreras del idioma — y la carta de aceptación.',
    'about.p2': 'Hoy hago coaching y consultoría para estudiantes y profesionales que quieren lo mismo. Hablo tu idioma: inglés y español.',
    'about.stat1': 'estudiantes asesorados',
    'about.stat2': 'admitidos en universidades europeas',
    'about.stat3': 'colocaciones financiadas',
    'about.photo': 'TU<br>FOTO<br>AQUÍ',
    'about.website': 'Visita mi sitio web personal',

    'test.tag': 'Testimonios',
    'test.title': 'LOS RESULTADOS <span class="hl">HABLAN</span>',
    'test.q1': '"Pasé de cero ideas a una posición financiada en los Países Bajos en cinco meses. La ayuda con la propuesta cambió todo."',
    'test.a1': 'María, México → Países Bajos',
    'test.q2': '"Las entrevistas simuladas fueron duras — justo lo que necesitaba. Entré tranquila a la real y conseguí la oferta."',
    'test.a2': 'Carlos, Colombia → España',
    'test.q3': '"Estrategia clara, retroalimentación honesta y una coach que entendía el contexto latinoamericano. Vale cada euro."',
    'test.a3': 'Valentina, Argentina → Alemania',

    'gallery.tag': 'Galería',
    'gallery.title': 'EL <span class="hl">VIAJE</span>',
    'gallery.note': 'Fotos de ejemplo — pronto añadiré mis propias imágenes aquí.',

    'faq.tag': 'FAQ',
    'faq.title': 'BUENAS<br><span class="hl">PREGUNTAS</span>',
    'faq.q1': '¿Necesito una maestría para aplicar?',
    'faq.a1': 'La mayoría de los doctorados europeos piden maestría, pero hay excepciones. Mapeamos tu caso específico en la llamada de descubrimiento.',
    'faq.q2': '¿Las sesiones son en inglés o español?',
    'faq.a2': 'Como prefieras. La mayoría de mis clientes son latinoamericanos, así que el español es lo habitual — con todos los documentos de aplicación preparados en inglés.',
    'faq.q3': '¿Cuánto tarda el proceso?',
    'faq.a3': 'Un plazo típico es de 4 a 9 meses desde el inicio hasta una oferta financiada. Algunos lo logran antes; otros tardan más según el campo.',
    'faq.q4': '¿Y si no consigo una oferta?',
    'faq.a4': 'Con el paquete Todo incluido me quedo contigo hasta que consigas una oferta financiada, con revisiones de estrategia durante el camino.',

    'contact.tag': 'Hablemos',
    'contact.title': '¿LISTO PARA<br>MUDARTE A <span class="hl">EUROPA?</span>',
    'contact.sub': 'Reserva una llamada gratuita de 15 minutos. Dime a dónde quieres ir y te diré cómo llegar.',
    'contact.opt0': 'Elige un paquete…',
    'contact.opt1': 'Esencial',
    'contact.opt2': 'Pro',
    'contact.opt3': 'Todo incluido',
    'contact.submit': 'Solicita tu llamada gratuita',
    'contact.ok': '¡Gracias! Responderé en menos de 24 horas.',

    'footer.line': 'Coaching y consultoría para futuros doctores en Europa.',
    'footer.email': 'hello@phdeu.coach',
    'footer.ig': 'Instagram',
    'footer.li': 'LinkedIn',
  }
};

/* ---------- i18n ---------- */
function setLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const text = TRANSLATIONS[lang] && TRANSLATIONS[lang][key];
    if (text !== undefined) el.innerHTML = text;
  });
  document.querySelectorAll('.lang-toggle__opt').forEach((opt) => {
    opt.classList.toggle('is-active', opt.dataset.langOpt === lang);
  });
  localStorage.setItem('phdeu-lang', lang);
}

/* ---------- theme ---------- */
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = document.getElementById('themeToggle');
  btn.textContent = theme === 'dark' ? '☀' : '☾';
  localStorage.setItem('phdeu-theme', theme);
}

function initTheme() {
  const saved = localStorage.getItem('phdeu-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(saved || (prefersDark ? 'dark' : 'light'));
}

/* ---------- wire up ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  const savedLang = localStorage.getItem('phdeu-lang');
  setLang(savedLang || document.documentElement.lang || 'en');

  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });

  const langToggle = document.getElementById('langToggle');
  langToggle.addEventListener('click', () => {
    setLang(document.documentElement.lang === 'es' ? 'en' : 'es');
  });

  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('formOk').hidden = false;
    form.reset();
    setTimeout(() => { document.getElementById('formOk').hidden = true; }, 6000);
  });
});
