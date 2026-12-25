/**
 * Where to draw an image so it fits a screen.
 * With `keep`, the image is centered and never stretched or cropped.
 */
export function fitInside(imageWidth, imageHeight, screenWidth, screenHeight, keep = true) {
  if (!keep) return { x: 0, y: 0, width: screenWidth, height: screenHeight }
  const scale = Math.min(screenWidth / imageWidth, screenHeight / imageHeight)
  const width = Math.max(1, Math.round(imageWidth * scale))
  const height = Math.max(1, Math.round(imageHeight * scale))
  return {
    x: Math.floor((screenWidth - width) / 2),
    y: Math.floor((screenHeight - height) / 2),
    width,
    height,
  }
}
