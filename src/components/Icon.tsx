import type { CSSProperties } from "react";
import { techIcons, type TechIcon } from "@/lib/tech";

export function Glyph({ icon, className }: { icon: TechIcon; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path
        d={icon.path}
        fill={icon.stroke ? "none" : "currentColor"}
        stroke={icon.stroke ? "currentColor" : undefined}
        strokeWidth={icon.stroke ? 2 : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A technology chip: its mark, its name, and the brand colour on hover. Unknown names render nothing. */
export function TechTag({ name }: { name: string }) {
  const icon = techIcons[name];
  if (!icon) return null;
  // very dark brand colours vanish on the ink sections, so those keep the text colour
  const dark = icon.color ? luminance(icon.color) < 0.12 : true;
  const style = { "--brand": dark ? "currentColor" : icon.color } as CSSProperties;
  return (
    <li className="tech" style={style}>
      <Glyph icon={icon} className="tech__icon" />
      <span>{name}</span>
    </li>
  );
}

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
