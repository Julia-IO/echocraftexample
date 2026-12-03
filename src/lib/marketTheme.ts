export type MarketTheme = 'default' | 'es-ES' | 'ja-JP';

/** Bare language folders use the guide's reference market; other regions use the shared default. */
export function resolveMarketTheme(locale: string): MarketTheme {
  const normalized = locale.trim().replace(/_/g, '-').toLowerCase();
  if (normalized === 'es' || normalized === 'es-es') return 'es-ES';
  if (normalized === 'ja' || normalized === 'ja-jp') return 'ja-JP';
  return 'default';
}

export function applyMarketTheme(locale: string, root: HTMLElement = document.documentElement) {
  root.lang = locale;
  root.dataset.market = resolveMarketTheme(locale);
}
