import { describe, expect, it } from 'vitest';
import { applyMarketTheme, resolveMarketTheme } from '@/lib/marketTheme';

describe('market design selection', () => {
  it('uses the Spanish design for es and es-ES folders', () => {
    expect(resolveMarketTheme('es')).toBe('es-ES');
    expect(resolveMarketTheme('ES-es')).toBe('es-ES');
  });
  it('uses the Japanese design for ja and ja-JP folders', () => {
    expect(resolveMarketTheme('ja')).toBe('ja-JP');
    expect(resolveMarketTheme('ja-JP')).toBe('ja-JP');
  });
  it('keeps English on the shared default', () => {
    expect(resolveMarketTheme('en')).toBe('default');
    expect(resolveMarketTheme('en-US')).toBe('default');
  });
  it('gives unspecified markets a shared default', () => {
    for (const locale of ['fr', 'de', 'fr-FR', 'de-DE', 'es-MX', 'ko']) {
      expect(resolveMarketTheme(locale)).toBe('default');
    }
  });
  it('updates document language and resets the theme when switching markets', () => {
    const root = document.createElement('div');
    applyMarketTheme('ja-JP', root);
    expect(root.lang).toBe('ja-JP');
    expect(root.dataset.market).toBe('ja-JP');
    applyMarketTheme('fr', root);
    expect(root.lang).toBe('fr');
    expect(root.dataset.market).toBe('default');
  });
});
