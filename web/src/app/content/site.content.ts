/**
 * Single source of truth for every editable value on the landing page.
 * Anything the client still has to provide is marked `TODO(client)`.
 * Visible `[PLACEHOLDER]` strings are intentional: they show the client what is missing.
 */

export interface Goal {
  id: string;
  num: string;
  title: string;
  desc: string;
  /** Lower-case phrase used inside the WhatsApp message ("mi objetivo es ..."). */
  phrase: string;
}

export interface Level {
  id: string;
  label: string;
  /** Phrase used inside the WhatsApp message. */
  phrase: string;
}

export interface Plan {
  name: string;
  desc: string;
  price: string;
  period: string;
  featured?: boolean;
  features: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export const SITE = {
  brandName: 'DX Performance',
  coachName: 'Xiomara Rios',

  // TODO(client): real WhatsApp number, digits only with country code (no "+", spaces or dashes).
  whatsappNumber: '570000000000',
  // TODO(client): text shown in the footer for the WhatsApp number.
  whatsappDisplay: '[NÚMERO]',
  // TODO(client): Instagram handle without "@". Empty keeps the visible placeholder.
  instagramHandle: '',

  greeting: 'Hola Xiomara, quiero empezar a entrenar contigo. ¿Me cuentas más?',

  hero: {
    eyebrow: 'Fitness Coach · Online y presencial',
    lead: 'Entrenamiento con intención y disciplina. Un plan hecho para tu cuerpo, tu objetivo y tu ritmo — y yo acompañándote en cada paso.',
  },

  /** Section 01 — "quiero conocerte". */
  discover: {
    eyebrow: '01 — Primero, quiero conocerte',
    title: '¿Qué quieres lograr?',
    lead: 'Cuéntame tu objetivo y cuánto tiempo llevas entrenando. Con eso te recomiendo el camino correcto.',
    goals: [
      {
        id: 'musculo',
        num: 'i.',
        title: 'Ganar masa muscular',
        desc: 'Construir fuerza y volumen con un plan progresivo y bien estructurado.',
        phrase: 'ganar masa muscular',
      },
      {
        id: 'peso',
        num: 'ii.',
        title: 'Pérdida de peso',
        desc: 'Bajar grasa de forma sostenible, sin dietas extremas ni rebotes.',
        phrase: 'perder peso',
      },
      {
        id: 'tono',
        num: 'iii.',
        title: 'Tonificación',
        desc: 'Definir y firmar tu cuerpo, ganando forma y energía.',
        phrase: 'tonificar mi cuerpo',
      },
    ] as Goal[],
    levels: [
      { id: 'cero', label: 'Aún no entreno', phrase: 'todavía no entreno' },
      { id: 'menos6', label: 'Menos de 6 meses', phrase: 'llevo menos de 6 meses entrenando' },
      { id: 'seis2', label: '6 meses – 2 años', phrase: 'llevo entre 6 meses y 2 años entrenando' },
      { id: 'mas2', label: 'Más de 2 años', phrase: 'llevo más de 2 años entrenando' },
    ] as Level[],
    defaultGoalId: 'musculo',
    defaultLevelId: 'menos6',
  },

  /** Section 02 — "mi historia". */
  story: {
    eyebrow: '02 — Mi historia',
    title: 'Soy Xiomara.',
    // TODO(client): where she is from.
    origin: '[CIUDAD, PAÍS]',
    // TODO(client): how long she has been training.
    trainingTime: '[X AÑOS]',
    // TODO(client): how she started: what took her to the gym and what changed.
    intro: '[Cómo empezaste: qué te llevó al gimnasio y qué cambió en ti.]',
    // TODO(client): her physical transformation story.
    transformation:
      '[Tu transformación física: de dónde partiste, qué te costó y qué aprendiste. Esto es lo que hoy enseño a mis alumnas.]',
    // TODO(client): real numbers.
    stats: [
      { value: '[X]', label: 'Años entrenando' },
      { value: '[X]', label: 'Alumnas' },
      { value: '[X]', label: 'Certificaciones' },
    ] as Stat[],
    changeTitle: 'Mi cambio físico',
  },

  /**
   * Media slots. Leave '' to show the dashed placeholder; set a path or URL
   * (image: .jpg/.png/.webp, video: .mp4/.webm) to replace it.
   * Put files in `web/public/media/` and reference them as '/media/<file>'.
   */
  media: {
    // TODO(client): background reel for the hero (10–15 s, .mp4).
    heroVideo: '',
    // TODO(client): vertical 4:5 portrait of Xiomara.
    portrait: '',
    // TODO(client): "before" photo.
    before: '',
    // TODO(client): "after" photo.
    after: '',
    // TODO(client): video of her process (.mp4).
    processVideo: '',
  },

  /** Section 03 — plans. */
  plans: {
    eyebrow: '03 — Planes',
    title: 'Elige cómo entrenamos',
    lead: 'Escoge tu plan y escríbeme. Yo misma reviso tu caso y te confirmo todo por WhatsApp.',
    featuredBadge: 'Más elegido',
    items: [
      {
        name: 'Plan Inicio',
        // TODO(client): plan description, price and benefits.
        desc: '[Para quien empieza: rutina base y guía de técnica.]',
        price: '[PRECIO]',
        period: '/ mes',
        features: ['Rutina personalizada', 'Guía de técnica en video', 'Seguimiento mensual', '[BENEFICIO]'],
      },
      {
        name: 'Plan Transformación',
        // TODO(client): plan description, price and benefits.
        desc: '[Mi plan más completo para un cambio visible.]',
        price: '[PRECIO]',
        period: '/ mes',
        featured: true,
        features: [
          'Rutina + plan de alimentación',
          'Ajustes cada 2 semanas',
          'Soporte por WhatsApp',
          'Check-in de progreso',
          '[BENEFICIO]',
        ],
      },
      {
        name: 'Plan Élite 1:1',
        // TODO(client): plan description, price and benefits.
        desc: '[Acompañamiento total, presencial u online.]',
        price: '[PRECIO]',
        period: '/ mes',
        features: ['Sesiones 1:1', 'Plan integral a medida', 'Soporte prioritario', '[BENEFICIO]'],
      },
    ] as Plan[],
  },

  cta: {
    title: 'Tu cambio empieza con un mensaje',
    lead: 'Escríbeme, cuéntame dónde estás hoy y armamos juntas tu plan.',
  },
};
