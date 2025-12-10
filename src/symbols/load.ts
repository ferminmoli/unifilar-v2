import { Position } from "../types";
import { getColorByTension, getStrokeWidthByTension } from "../utils/colors";

const SIZE = 35;
const ARROW_SIZE = 8;

export function drawLoad(pos: Position, potencia?: string, tension?: string): string {
  const { x, y } = pos;
  
  // Color y grosor según nivel de tensión
  const color = getColorByTension(tension);
  const strokeWidth = getStrokeWidthByTension(tension);
  
  // Contacto de conexión - color según tensión
  const contact = `<circle cx="${x}" cy="${y - SIZE / 2}" r="4" fill="${color}"/>`;
  
  // Línea vertical - color según tensión
  const line = `<line x1="${x}" y1="${y - SIZE / 2}" x2="${x}" y2="${y + SIZE / 2}" stroke="${color}" stroke-width="${strokeWidth}"/>`;
  
  // Flecha hacia abajo representando carga
  const arrow = `<path d="M ${x} ${y + SIZE / 2} L ${x - ARROW_SIZE} ${y + SIZE / 2 - ARROW_SIZE} M ${x} ${y + SIZE / 2} L ${x + ARROW_SIZE} ${y + SIZE / 2 - ARROW_SIZE}" stroke="#000000" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  
  // Etiqueta de potencia si existe
  let potenciaLabel = "";
  if (potencia) {
    potenciaLabel = `<text x="${x}" y="${y + SIZE / 2 + 18}" text-anchor="middle" font-size="10" font-weight="bold" fill="#333333">${potencia}</text>`;
  }
  
  return `${contact}${line}${arrow}${potenciaLabel}`;
}

