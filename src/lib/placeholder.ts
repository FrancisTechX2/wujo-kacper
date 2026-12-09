/**
 * Grey "image goes here" boxes, generated as inline SVG so no file is needed.
 * Each one keeps the width and height of the image it stands in for, so the
 * layout looks the same once a real photo replaces it.
 *
 * To use a real image, put the file in /public/images and swap the
 * placeholder(...) call (in src/content/site.ts or a subpage component) for its
 * path, e.g. "/images/portrait.webp".
 */
export function placeholder(width: number, height: number, label = "Tu Twoje zdjęcie"): string {
  const fontSize = Math.round(Math.max(9, Math.min(28, Math.min(width, height) / 9)));
  const inset = Math.max(1, Math.min(3, Math.round(Math.min(width, height) / 60)));
  const text = width < 60 || height < 24 ? "" : escapeXml(label);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#ece5e1"/><rect x="${inset}" y="${inset}" width="${width - inset * 2}" height="${height - inset * 2}" fill="none" stroke="#8d8a91" stroke-width="${inset}" stroke-dasharray="${inset * 6} ${inset * 4}"/><text x="50%" y="50%" fill="#54505b" font-family="system-ui, sans-serif" font-size="${fontSize}" font-weight="600" text-anchor="middle" dominant-baseline="central">${text}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
