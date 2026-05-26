export type LayoutMode = "auto" | "stack" | "grid" | "ten-frame" | "array";

export interface BlockPosition {
  x: number;
  y: number;
  index: number;
}

export interface LayoutResult {
  positions: BlockPosition[];
  width: number;
  height: number;
}

export function generateBlockPositions(value: number, layout: LayoutMode): LayoutResult {
  let normalized = Math.max(1, Math.floor(value));
  if (layout === "auto") {
    if (normalized <= 5) layout = "stack";
    else if (normalized <= 20) layout = "ten-frame";
    else layout = "grid";
  }

  const block = 60;
  const gap = 4;
  const cell = block + gap;

  let cols = 1;
  let rows = 1;
  const positions: BlockPosition[] = [];

  if (layout === "stack") {
    cols = 1;
    rows = normalized;
    for (let i = 0; i < normalized; i++) {
      positions.push({ x: 0, y: (normalized - 1 - i) * cell, index: i });
    }
  } else if (layout === "grid") {
    cols = Math.ceil(Math.sqrt(normalized));
    rows = Math.ceil(normalized / cols);
    for (let i = 0; i < normalized; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      positions.push({ x: c * cell, y: (rows - 1 - r) * cell, index: i });
    }
  } else if (layout === "ten-frame") {
    cols = Math.min(normalized, 5);
    const groupSize = 10;
    rows = 0;
    for (let i = 0; i < normalized; i++) {
      const groupIndex = Math.floor(i / groupSize);
      const indexInGroup = i % groupSize;
      const c = indexInGroup % 5;
      const rInGroup = Math.floor(indexInGroup / 5);
      const r = groupIndex * 3 + rInGroup;
      if (r > rows) rows = r;
      positions.push({ x: c * cell, y: r * cell, index: i });
    }
    rows += 1;
    cols = Math.max(cols, Math.min(normalized, 5));
  } else if (layout === "array") {
    cols = Math.floor(Math.sqrt(normalized));
    while (normalized % cols !== 0 && cols > 1) cols -= 1;
    if (cols === 1 && normalized > 3) cols = Math.ceil(Math.sqrt(normalized));
    rows = Math.ceil(normalized / cols);
    for (let i = 0; i < normalized; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      positions.push({ x: c * cell, y: (rows - 1 - r) * cell, index: i });
    }
  }

  return {
    positions,
    width: cols * cell - gap,
    height: rows * cell - gap,
  };
}
