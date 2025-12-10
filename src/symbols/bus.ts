import { Position } from "../types";
import { getColorByTension, getDarkerColor } from "../utils/colors";

const BUS_LENGTH = 200;
const BUS_HEIGHT = 14;

export function drawBus(pos: Position, length: number = BUS_LENGTH, tension?: string): string {
  const { x, y } = pos;
  const color = getColorByTension(tension);
  const strokeColor = getDarkerColor(color, 0.2);
  // Barra con color según nivel de tensión según CAMMESA/Transener
  return `<rect x="${x - length / 2}" y="${y - BUS_HEIGHT / 2}" width="${length}" height="${BUS_HEIGHT}" fill="${color}" stroke="${strokeColor}" stroke-width="2"/>`;
}

