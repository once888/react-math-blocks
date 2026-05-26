import * as React from "react";
import { getBlockColor } from "../colors";
import { generateBlockPositions } from "../layout";
import type { MathBlocksProps } from "../types";

export function MathBlocks({
  value,
  layout = "auto",
  colorStyle = "Rainbow",
  face = "Happy",
  showNumberLabel = true,
  showCountingDots = false,
  size = 320,
  className,
  title,
}: MathBlocksProps): React.JSX.Element {
  const safeValue = Math.max(1, Math.min(100, Math.floor(value || 1)));
  const { positions, width, height } = generateBlockPositions(safeValue, layout);

  const view = 800;
  const padding = 120;
  const scale = Math.min((view - padding * 2) / Math.max(width, height), 1.5);
  const contentWidth = width * scale;
  const contentHeight = height * scale;
  const offsetX = (view - contentWidth) / 2;
  const offsetY = (view - contentHeight) / 2;

  const blockSize = 60;
  const topBlock = positions.reduce((prev, curr) => {
    if (curr.y < prev.y) return curr;
    if (curr.y === prev.y && curr.x < prev.x) return curr;
    return prev;
  }, positions[0]);

  const isBW = colorStyle === "B&W (Coloring)";
  const strokeColor = isBW ? "#111827" : "rgba(0,0,0,0.15)";
  const strokeWidth = isBW ? 4 : 2;
  const label = title || `Math blocks ${safeValue}`;

  return (
    <svg
      viewBox={`0 0 ${view} ${view}`}
      width={size}
      height={size}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
    >
      <title>{label}</title>
      <g transform={`translate(${offsetX}, ${offsetY}) scale(${scale})`}>
        {positions.map((pos) => {
          const color = getBlockColor(pos.index, colorStyle);
          const isTop = pos.index === topBlock.index;

          return (
            <g key={pos.index} transform={`translate(${pos.x}, ${pos.y})`}>
              <rect
                x={0}
                y={0}
                width={blockSize}
                height={blockSize}
                rx={12}
                fill={color}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
              />

              {!isBW && (
                <rect
                  x={0}
                  y={0}
                  width={blockSize}
                  height={blockSize}
                  rx={12}
                  fill="url(#rmb-highlight)"
                  opacity={0.3}
                />
              )}

              {showCountingDots && (
                <circle
                  cx={blockSize / 2}
                  cy={blockSize / 2}
                  r={8}
                  fill={isBW ? "none" : "rgba(255,255,255,0.6)"}
                  stroke={isBW ? "#111827" : "none"}
                  strokeWidth={isBW ? 3 : 0}
                />
              )}

              {isTop && (
                <g transform="translate(10, 15)">
                  {face === "Happy" && (
                    <>
                      <circle cx={10} cy={10} r={4} fill="#1F2937" />
                      <circle cx={30} cy={10} r={4} fill="#1F2937" />
                      <path d="M 10 20 Q 20 28 30 20" fill="none" stroke="#1F2937" strokeWidth={2.5} strokeLinecap="round" />
                    </>
                  )}
                  {face === "Smile" && (
                    <>
                      <path d="M 8 10 Q 12 6 16 10" fill="none" stroke="#1F2937" strokeWidth={2.5} strokeLinecap="round" />
                      <path d="M 24 10 Q 28 6 32 10" fill="none" stroke="#1F2937" strokeWidth={2.5} strokeLinecap="round" />
                      <path d="M 14 20 Q 20 26 26 20" fill="none" stroke="#1F2937" strokeWidth={2.5} strokeLinecap="round" />
                    </>
                  )}
                  {face === "Surprised" && (
                    <>
                      <circle cx={10} cy={10} r={3} fill={isBW ? "white" : "#1F2937"} stroke="#1F2937" strokeWidth={isBW ? 2 : 0} />
                      <circle cx={30} cy={10} r={3} fill={isBW ? "white" : "#1F2937"} stroke="#1F2937" strokeWidth={isBW ? 2 : 0} />
                      <ellipse cx={20} cy={22} rx={4} ry={6} fill={isBW ? "white" : "#1F2937"} stroke="#1F2937" strokeWidth={isBW ? 2 : 0} />
                    </>
                  )}
                  {face === "Thinking" && (
                    <>
                      <circle cx={10} cy={10} r={3} fill="#1F2937" />
                      <circle cx={30} cy={10} r={3} fill="#1F2937" />
                      <path d="M 15 22 L 25 22" fill="none" stroke="#1F2937" strokeWidth={2.5} strokeLinecap="round" />
                    </>
                  )}
                </g>
              )}
            </g>
          );
        })}

        {showNumberLabel && (
          <text
            x={topBlock.x + blockSize / 2}
            y={topBlock.y - 12}
            fontSize={36}
            fontWeight="bold"
            textAnchor="middle"
            fill="#1F2937"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            {safeValue}
          </text>
        )}
      </g>

      <defs>
        <linearGradient id="rmb-highlight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity={0.8} />
          <stop offset="100%" stopColor="white" stopOpacity={0} />
        </linearGradient>
      </defs>
    </svg>
  );
}
