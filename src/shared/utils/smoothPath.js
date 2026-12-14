/**
 * Builds a smooth cubic-bezier SVG path through the supplied points.
 *
 * @param {Array<[number, number]>} points
 * @returns {string} SVG path `d` attribute
 */
export function smoothPath(points) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    const [x0, y0] = points[i - 1];
    const [x1, y1] = points[i];
    const mx = (x0 + x1) / 2;
    d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return d;
}
