export type ColorStyle =
  | "Rainbow"
  | "Single Color"
  | "Warm"
  | "Cool"
  | "Pastel"
  | "B&W (Coloring)";

const rainbow = ["#EF4444", "#F97316", "#EAB308", "#22C55E", "#3B82F6", "#8B5CF6", "#EC4899"];
const warm = ["#EF4444", "#F97316", "#F59E0B", "#EAB308", "#FB923C", "#F87171"];
const cool = ["#3B82F6", "#06B6D4", "#10B981", "#22C55E", "#6366F1", "#8B5CF6"];
const pastel = ["#FCA5A5", "#FDBA74", "#FDE047", "#86EFAC", "#93C5FD", "#C4B5FD", "#F9A8D4"];

export function getBlockColor(index: number, style: ColorStyle): string {
  switch (style) {
    case "Single Color":
      return "#3B82F6";
    case "Warm":
      return warm[index % warm.length];
    case "Cool":
      return cool[index % cool.length];
    case "Pastel":
      return pastel[index % pastel.length];
    case "B&W (Coloring)":
      return "#FFFFFF";
    case "Rainbow":
    default:
      return rainbow[index % rainbow.length];
  }
}
