import React from "react";
import { PixelBowIcon, PixelHeartIcon, PixelSparkleIcon } from "./icons";

export type RetroWindowVariant = "blush" | "rose" | "cherry" | "cream";
export type RetroWindowIcon = "bow" | "heart" | "sparkle";

type RetroWindowProps = {
  title: string;
  id?: string;
  className?: string;
  ariaLabel?: string;
  variant?: RetroWindowVariant;
  icon?: RetroWindowIcon;
  statusText?: string;
  showPalette?: boolean;
  as?: "section" | "div";
  children: React.ReactNode;
};

const PALETTE_SWATCHES = [
  "#5c3b47",
  "#8e5a6a",
  "#c9526b",
  "#ef798a",
  "#f4a5b5",
  "#fbd1dc",
  "#fff5f7",
  "#fff2c6",
  "#b8d4c5",
  "#9ec4d4",
  "#e2b8e0",
  "#f7b89c",
];

function TitleIcon({ icon }: { icon: RetroWindowIcon }) {
  if (icon === "bow") return <PixelBowIcon size={16} />;
  if (icon === "heart") return <PixelHeartIcon size={14} />;
  return <PixelSparkleIcon size={14} />;
}

/**
 * Win95-inspired pastel pink window chrome matching the retro desktop aesthetic.
 */
export default function RetroWindow({
  title,
  id,
  className = "",
  ariaLabel,
  variant = "blush",
  icon = "bow",
  statusText,
  showPalette = false,
  as = "section",
  children,
}: RetroWindowProps) {
  const Tag = as;

  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={`retro-win retro-win--${variant} ${className}`.trim()}
    >
      <div className="retro-win__bar" aria-hidden="true">
        <div className="retro-win__title-group">
          <span className="retro-win__icon">
            <TitleIcon icon={icon} />
          </span>
          <span className="retro-win__title">{title}</span>
        </div>

        <div className="retro-win__controls">
          <span className="retro-win__ctrl">_</span>
          <span className="retro-win__ctrl">□</span>
          <span className="retro-win__ctrl retro-win__ctrl--close">×</span>
        </div>
      </div>

      <div className="retro-win__body">{children}</div>

      {showPalette ? (
        <div className="retro-win__palette" aria-hidden="true">
          <div className="retro-win__active-colors">
            <span className="retro-win__swatch-top" />
            <span className="retro-win__swatch-bottom" />
          </div>
          <div className="retro-win__swatches">
            {PALETTE_SWATCHES.map((color) => (
              <span key={color} className="retro-win__swatch" style={{ backgroundColor: color }} />
            ))}
          </div>
        </div>
      ) : null}

      {statusText ? (
        <div className="retro-win__status" aria-hidden="true">
          <span className="retro-win__status-cell">{statusText}</span>
          <span className="retro-win__status-grip">◢</span>
        </div>
      ) : null}
    </Tag>
  );
}
