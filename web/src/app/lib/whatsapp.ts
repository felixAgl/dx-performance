/**
 * Builds a wa.me deep link. Non-digit characters in the number are stripped.
 * Returns `fallbackUrl` when the number has no digits and a fallback is given.
 */
export function buildWhatsAppUrl(number: string, message: string, fallbackUrl = ''): string {
  const digits = number.replace(/\D/g, '');
  if (!digits && fallbackUrl) return fallbackUrl;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Message sent from section 01 (goal + level + optional name). */
export function buildIntroMessage(opts: {
  goalPhrase: string;
  levelPhrase: string;
  name?: string;
}): string {
  const name = (opts.name ?? '').trim();
  const who = name ? `Hola Xiomara, soy ${name}. Mi objetivo es ` : 'Hola Xiomara, mi objetivo es ';
  return `${who}${opts.goalPhrase} y ${opts.levelPhrase}. ¿Qué plan me recomiendas?`;
}

/** Message sent from a plan card. */
export function buildPlanMessage(planName: string): string {
  return `Hola Xiomara, me interesa el ${planName}. ¿Me cuentas más?`;
}
