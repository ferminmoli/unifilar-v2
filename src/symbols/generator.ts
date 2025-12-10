import { Position } from "../types";
import { getColorByTension, getStrokeWidthByTension } from "../utils/colors";

const SIZE = 45;
const CONNECTION_LENGTH = 20;

export function drawGenerator(pos: Position, potencia?: string, tipoGen?: string, tension?: string): string {
  const { x, y } = pos;
  
  // Color y grosor según nivel de tensión
  const color = getColorByTension(tension);
  const strokeWidth = getStrokeWidthByTension(tension);
  
  // Contacto de conexión - color según tensión
  const contact = `<circle cx="${x}" cy="${y - SIZE / 2 - CONNECTION_LENGTH}" r="4" fill="${color}"/>`;
  
  // Línea de conexión - color según tensión
  const line = `<line x1="${x}" y1="${y - SIZE / 2 - CONNECTION_LENGTH}" x2="${x}" y2="${y - SIZE / 2}" stroke="${color}" stroke-width="${strokeWidth}"/>`;
  
  // Círculo representando generador (más grande y visible)
  const circle = `<circle cx="${x}" cy="${y}" r="${SIZE / 2}" fill="#FFFFFF" stroke="#000000" stroke-width="3"/>`;
  
  // Símbolo en el centro: tipo de generador o "G"
  const genSymbol = tipoGen || "G";
  const symbol = `<text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="bold" fill="#000000">${genSymbol}</text>`;
  
  // Etiqueta de potencia si existe
  let potenciaLabel = "";
  if (potencia) {
    potenciaLabel = `<text x="${x}" y="${y + SIZE / 2 + 18}" text-anchor="middle" font-size="10" font-weight="bold" fill="#333333">${potencia}</text>`;
  }
  
  return `${contact}${line}${circle}${symbol}${potenciaLabel}`;
}

