export function getEraserCursor(
  eraserLineWidth: number,
  eraserSize = 32,
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${eraserSize}" height="${eraserSize}">
    <circle cx="${eraserSize / 2}" cy="${eraserSize / 2}" r="${eraserSize / 2 - eraserLineWidth / 2}" fill="none" stroke="#000" stroke-width="${eraserLineWidth}"/>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${eraserSize / 2} ${eraserSize / 2}, auto`;
}
