import { makeBadge } from "badge-maker";
import { fromString } from "css-color-converter";

const styles = ["flat", "flat-square", "for-the-badge", "social", "plastic"];
const modernStyles = ["modern", "modern-square", "modern-outline"];

type Style = "flat" | "flat-square" | "for-the-badge" | "social" | "plastic";

interface Options {
  labelColor: string | null;
  color: string | null;
  style: string | null;
}

export function generateBadge(label: string, value: string, options: Options) {
  if (modernStyles.includes(options.style || "")) {
    return generateModernBadge(label, value, options);
  }

  let style: Style = "flat-square";

  if (styles.includes(options.style || "")) {
    style = options.style as Style;
  }

  const labelColor = options.labelColor || "black";
  const color = options.color || "grey";

  const badge = makeBadge({
    style,
    labelColor,
    message: value,
    label,
    color,
  });

  return badge;
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&apos;",
    };

    return entities[character];
  });
}

function textWidth(value: string) {
  return Math.ceil(Array.from(value).length * 6.7);
}

function textColorForBackground(color: string) {
  const parsedColor = fromString(color);

  if (!parsedColor) return "#ffffff";

  const [red, green, blue] = parsedColor.toRgbaArray();
  const brightness = (red * 299 + green * 587 + blue * 114) / 255000;

  return brightness > 0.69 ? "#333333" : "#ffffff";
}

function generateModernBadge(label: string, value: string, options: Options) {
  const safeLabel = escapeXml(label);
  const safeValue = escapeXml(value);
  const height = 32;
  const centerY = height / 2;
  const textBaseline = 20.25;
  const labelX = 27;
  const edgeInset = 5;
  const valueWidth = Math.max(36, textWidth(value) + 18);
  const width = Math.max(96, labelX + textWidth(label) + 4 + valueWidth + edgeInset);
  const outline = options.style === "modern-outline";
  const radius = options.style === "modern-square" ? 4 : 8;
  const labelColor = escapeXml(options.labelColor || "#18181b");
  const color = escapeXml(options.color || "#ffffff");
  const background = outline ? "#ffffff" : labelColor;
  const labelText = textColorForBackground(background);
  const valueText = textColorForBackground(color);
  const border = outline ? "#d4d4d8" : "#ffffff2e";
  const valueX = width - valueWidth - edgeInset;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${safeLabel}: ${safeValue}">
  <title>${safeLabel}: ${safeValue}</title>
  <rect x=".5" y=".5" width="${width - 1}" height="${height - 1}" rx="${radius}" fill="${background}" stroke="${border}"/>
  <rect x="${valueX}" y="5" width="${valueWidth}" height="22" rx="${Math.max(3, radius - 3)}" fill="${color}" stroke="${outline && !options.color ? "#e4e4e7" : "#ffffff24"}"/>
  <g fill="none" stroke="${outline ? "#52525b" : "#ffffff"}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".8">
    <path d="M8.5 ${centerY}s2.5-3.75 6-3.75 6 3.75 6 3.75-2.5 3.75-6 3.75-6-3.75-6-3.75Z"/>
    <circle cx="14.5" cy="${centerY}" r="1.6"/>
  </g>
  <g font-family="ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-size="12" font-weight="500">
    <text x="${labelX}" y="${textBaseline}" fill="${labelText}">${safeLabel}</text>
    <text x="${valueX + valueWidth / 2}" y="${textBaseline}" fill="${valueText}" text-anchor="middle">${safeValue}</text>
  </g>
</svg>`;
}
