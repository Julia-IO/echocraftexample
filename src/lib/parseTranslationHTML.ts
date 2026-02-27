// Flatten a nested object into key-value pairs for localization tables
export function flattenObject(obj: any, prefix = ''): { key: string; value: string }[] {
  const results: { key: string; value: string }[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      results.push({ key: fullKey, value });
    } else if (typeof value === 'boolean' || typeof value === 'number') {
      // skip non-string primitives
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (typeof item === 'string') {
          results.push({ key: `${fullKey}[${index}]`, value: item });
        } else if (typeof item === 'object' && item !== null) {
          results.push(...flattenObject(item, `${fullKey}[${index}]`));
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      results.push(...flattenObject(value, fullKey));
    }
  }
  return results;
}

// Parse an uploaded HTML translation file
// Supports two formats:
// 1. Table format with .key/.value cells (main strings)
// 2. Elements with data-key attributes (blog, docs, tutorials)
export function parseTranslationHTML(html: string): Record<string, any> {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  const flat: Record<string, string> = {};

  // Try table format first
  const rows = doc.querySelectorAll('table tbody tr');
  if (rows.length > 0) {
    rows.forEach(row => {
      const keyCell = row.querySelector('.key');
      const valueCell = row.querySelector('.value');
      if (keyCell && valueCell) {
        const key = keyCell.textContent?.trim() || '';
        const value = valueCell.textContent?.trim() || '';
        if (key && value) flat[key] = value;
      }
    });
  } else {
    // Fallback: data-key attributes
    const elements = doc.querySelectorAll('[data-key]');
    elements.forEach(el => {
      const key = el.getAttribute('data-key');
      const value = el.textContent?.trim() || '';
      if (key && value) flat[key] = value;
    });
  }

  return unflatten(flat);
}

function unflatten(flat: Record<string, string>): any {
  const result: any = {};
  for (const [path, value] of Object.entries(flat)) {
    setNested(result, path, value);
  }
  return result;
}

function setNested(obj: any, path: string, value: string) {
  const parts = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let current = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const part = parts[i];
    const nextPart = parts[i + 1];
    if (!(part in current)) {
      current[part] = /^\d+$/.test(nextPart) ? [] : {};
    }
    current = current[part];
  }
  current[parts[parts.length - 1]] = value;
}

// Deep merge source into target, returning a new object
// Untranslated keys fall back to target (English defaults)
export function deepMerge(target: any, source: any): any {
  if (!source) return target;
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (
      typeof source[key] === 'object' && source[key] !== null && !Array.isArray(source[key]) &&
      typeof target[key] === 'object' && target[key] !== null && !Array.isArray(target[key])
    ) {
      result[key] = deepMerge(target[key], source[key]);
    } else if (Array.isArray(source[key]) && Array.isArray(target[key])) {
      result[key] = target[key].map((item: any, i: number) => {
        if (source[key][i] !== undefined) {
          if (typeof item === 'object' && typeof source[key][i] === 'object') {
            return deepMerge(item, source[key][i]);
          }
          return source[key][i];
        }
        return item;
      });
    } else if (source[key] !== undefined) {
      result[key] = source[key];
    }
  }
  return result;
}

export function escapeHTML(str: string): string {
  return str.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
