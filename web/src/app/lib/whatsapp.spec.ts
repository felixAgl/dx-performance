import { describe, expect, it } from 'vitest';
import { buildIntroMessage, buildPlanMessage, buildWhatsAppUrl } from './whatsapp';

describe('whatsapp link builder', () => {
  it('builds a wa.me URL with digits only and an encoded message', () => {
    const url = buildWhatsAppUrl('+57 000-000-0000', 'Hola, ¿qué tal?');
    expect(url).toBe('https://wa.me/570000000000?text=' + encodeURIComponent('Hola, ¿qué tal?'));
  });

  it('includes the name only when given', () => {
    const base = { goalPhrase: 'perder peso', levelPhrase: 'llevo más de 2 años entrenando' };
    expect(buildIntroMessage({ ...base, name: ' Laura ' })).toBe(
      'Hola Xiomara, soy Laura. Mi objetivo es perder peso y llevo más de 2 años entrenando. ¿Qué plan me recomiendas?',
    );
    expect(buildIntroMessage(base)).toBe(
      'Hola Xiomara, mi objetivo es perder peso y llevo más de 2 años entrenando. ¿Qué plan me recomiendas?',
    );
  });

  it('builds the plan message', () => {
    expect(buildPlanMessage('Plan Inicio')).toBe('Hola Xiomara, me interesa el Plan Inicio. ¿Me cuentas más?');
  });
});
