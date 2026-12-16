export interface Size {
  width: number;
  height: number;
}

const FALLBACK: Size = { width: 100, height: 100 };

// parseSize reads the drawing size of an SVG document from its viewBox or width and height.
export function parseSize(text: string): Size {
  const tag = /<svg\b[^>]*>/i.exec(text)?.[0];
  if (!tag) {
    return FALLBACK;
  }
  const attr = (name: string) => new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, 'i').exec(tag)?.[1];
  const box = attr('viewBox')?.trim().split(/[\s,]+/).map(Number);
  if (box && box.length === 4 && box[2] > 0 && box[3] > 0) {
    return { width: box[2], height: box[3] };
  }
  const width = parseFloat(attr('width') ?? '');
  const height = parseFloat(attr('height') ?? '');
  return width > 0 && height > 0 ? { width, height } : FALLBACK;
}

const cache = new Map<string, Promise<Size>>();

// loadSize returns the drawing size of the SVG at the url.
export function loadSize(url: string): Promise<Size> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.statusText))))
      .then(parseSize)
      .catch(() => FALLBACK);
    cache.set(url, p);
  }
  return p;
}
