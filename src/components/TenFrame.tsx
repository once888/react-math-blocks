import * as React from "react";
import { MathBlocks } from "./MathBlocks";
import type { TenFrameProps } from "../types";

export function TenFrame({
  value,
  colorStyle = "Pastel",
  showNumberLabel = true,
  showCountingDots = true,
  className,
  title,
}: TenFrameProps): React.JSX.Element {
  const safeValue = Math.max(1, Math.min(100, Math.floor(value || 1)));

  return (
    <MathBlocks
      value={safeValue}
      layout="ten-frame"
      colorStyle={colorStyle}
      showNumberLabel={showNumberLabel}
      showCountingDots={showCountingDots}
      className={className}
      title={title || `Ten-frame ${safeValue}`}
    />
  );
}
