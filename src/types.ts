import type { ColorStyle } from "./colors";
import type { LayoutMode } from "./layout";

export type FaceStyle = "Happy" | "Smile" | "Surprised" | "Thinking";

export interface MathBlocksProps {
  value: number;
  layout?: LayoutMode;
  colorStyle?: ColorStyle;
  face?: FaceStyle;
  showNumberLabel?: boolean;
  showCountingDots?: boolean;
  size?: number;
  className?: string;
  title?: string;
}

export interface TenFrameProps {
  value: number;
  colorStyle?: ColorStyle;
  showNumberLabel?: boolean;
  showCountingDots?: boolean;
  className?: string;
  title?: string;
}
