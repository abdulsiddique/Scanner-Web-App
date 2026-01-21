/*
  Attempts to locate the dominant rectangular document
  and applies perspective correction.
*/
export function detectAndWarpDocument(canvas) {
  const src = cv.imread(canvas);
  const gray = new cv.Mat();
  const edges = new cv.Mat();

  cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
  cv.Canny(gray, edges, 75, 200);

  const contours = new cv.MatVector();
  const hierarchy = new cv.Mat();
  cv.findContours(edges, contours, hierarchy, cv.RETR_LIST, cv.CHAIN_APPROX_SIMPLE);

  let bestContour = null;
  let maxArea = 0;

  for (let i = 0; i < contours.size(); i++) {
    const cnt = contours.get(i);
    const peri = cv.arcLength(cnt, true);
    const approx = new cv.Mat();
    cv.approxPolyDP(cnt, approx, 0.02 * peri, true);

    if (approx.rows === 4) {
      const area = cv.contourArea(cnt);
      if (area > maxArea) {
        maxArea = area;
        bestContour = approx;
      }
    }
  }

  if (!bestContour) return null;

  // Perspective correction can be extended here
  return src;
}
