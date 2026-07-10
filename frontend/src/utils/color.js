function hexToRgb(hex) {
  const c = (hex || "#0a0a0a").replace("#", "");
  return {
    r: parseInt(c.substring(0, 2), 16) || 0,
    g: parseInt(c.substring(2, 4), 16) || 0,
    b: parseInt(c.substring(4, 6), 16) || 0,
  };
}

function rgbToHex({ r, g, b }) {
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function mix(hex, target, ratio) {
  const c = hexToRgb(hex);
  const t = hexToRgb(target);
  return rgbToHex({
    r: c.r + (t.r - c.r) * ratio,
    g: c.g + (t.g - c.g) * ratio,
    b: c.b + (t.b - c.b) * ratio,
  });
}

// Pick readable text color (black or white) against an arbitrary background color.
export function contrastText(hex) {
  return luminance(hex) > 0.6 ? "#0a0a0a" : "#ffffff";
}

const MIN_QR_CONTRAST = 0.4;
const PULL_RATIO = 0.65;

// Order two colors as [dark, light] by luminance, so a QR code stays
// scannable (dark modules on a light background) no matter which color the
// admin picked first. If the two colors are too close in lightness (e.g. a
// saturated red vs. a saturated blue — very different hue, similar
// luminance), a camera-based scanner can struggle even though the colors
// look distinct to the eye, so pull them toward black/white until there's
// enough of a contrast floor.
export function orderByLuminance(colorA, colorB) {
  let [dark, light] =
    luminance(colorA) <= luminance(colorB) ? [colorA, colorB] : [colorB, colorA];

  if (luminance(light) - luminance(dark) < MIN_QR_CONTRAST) {
    dark = mix(dark, "#000000", PULL_RATIO);
    light = mix(light, "#ffffff", PULL_RATIO);
  }

  return [dark, light];
}
