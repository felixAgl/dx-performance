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
  /** ISO date-time; the plan is hidden from this moment on (checked in the browser, no redeploy needed). */
  availableUntil?: string;
  features: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export const SITE = {
  brandName: 'DX Performance',
  coachName: 'Xiomara Rios',

  // Digits only with country code. Empty makes every CTA open an Instagram DM instead.
  whatsappNumber: '573127381546',
  whatsappDisplay: '+57 312 738 1546',
  instagramHandle: 'xiomara.performance',

  greeting: 'Hola Xiomara, quiero empezar a entrenar contigo. ¿Me cuentas más?',

  hero: {
    eyebrow: 'Personal Trainer · Rionegro, Antioquia',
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
    origin: 'Rionegro, Antioquia 🇨🇴',
    trainingTime: '6 años',
    intro:
      'Entendí que no se trata de entrenar más, sino de entrenar mejor: con técnica, intención en cada repetición y constancia.',
    transformation:
      'Mi cambio no fue solo físico. Trabajo mente, cuerpo y alimentación porque la transformación empieza desde adentro. Hoy acompaño procesos 1:1, de cerca y enfocados en resultados reales.',
    stats: [
      { value: '1:1', label: 'Procesos personalizados' },
      { value: '3', label: 'Pilares: mente · cuerpo · alimentación' },
      { value: '60', label: 'Días · Reto Pro Max' },
    ] as Stat[],
    changeTitle: 'Mi cambio físico',
  },

  /**
   * Media slots. Leave '' to show the dashed placeholder; set a path or URL
   * (image: .jpg/.png/.webp, video: .mp4/.webm) to replace it.
   * Put files in `web/public/media/` and reference them as '/media/<file>'.
   */
  media: {
    heroVideo: 'media/hero.mp4',
    portrait: 'media/retrato.jpg',
    // TODO(client): confirm before/after pair (taken from Instagram, 2022 vs 2026).
    before: 'media/antes.jpg',
    after: 'media/despues.jpg',
    processVideo: 'media/proceso.mp4',
  },

  /** Section 03 — plans. */
  plans: {
    eyebrow: '03 — Planes',
    title: 'Elige cómo entrenamos',
    lead: 'Escoge tu plan y escríbeme. Yo misma reviso tu caso y te confirmo todo por WhatsApp.',
    featuredBadge: 'Más elegido',
    items: [
      {
        name: 'Entrenamiento 1:1',
        // TODO(client): price.
        desc: 'Sesiones personalizadas conmigo, con técnica, intención y un plan diseñado para ti.',
        price: 'Consultar',
        period: '',
        features: ['Rutina 100% personalizada', 'Corrección de técnica en cada sesión', 'Seguimiento constante'],
      },
      {
        name: 'Reto 60 Días Pro Max',
        desc: 'Del 17 de diciembre al 17 de febrero. Cupos limitados.',
        price: '$90 USD',
        period: 'inscripción',
        featured: true,
        // Hidden automatically once enrollment closes (Colombia time).
        availableUntil: '2026-12-18T00:00:00-05:00',
        features: [
          'Plan de entrenamiento personalizado',
          'Plan de nutrición y suplementación',
          'Acompañamiento los 60 días',
          'Premio a la transformación más significativa',
        ],
      },
      {
        name: 'Proceso integral',
        // TODO(client): price.
        desc: 'Mente, cuerpo y alimentación: el proceso completo para un cambio desde adentro.',
        price: 'Consultar',
        period: '',
        features: ['Entrenamiento personalizado', 'Plan de alimentación', 'Check-ins de progreso', 'Soporte directo'],
      },
    ] as Plan[],
  },

  cta: {
    title: 'Tu cambio empieza con un mensaje',
    lead: 'Escríbeme, cuéntame dónde estás hoy y armamos juntas tu plan.',
  },
};
