export function recolorSvg(svg: string, color: string) {
  return svg
    .replace(/((?:stroke|fill|stop-color)\s*=\s*["'])(?!none["'])(?!transparent["'])(?!currentColor["'])(?!url\()[^"']+(?=["'])/gi, `$1${color}`)
    .replace(/((?:stroke|fill|stop-color)\s*:\s*)(?!none\b)(?!transparent\b)(?!currentColor\b)(?!url\()[^;}'"]+/gi, `$1${color}`);
}
