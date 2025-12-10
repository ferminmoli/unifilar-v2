import { Position } from "../types";
import { getColorByTension, getStrokeWidthByTension } from "../utils/colors";

const SIZE = 60;
const EXTENSION = 80;

export function drawLine(pos: Position, label?: string, longitud?: string, tension?: string, codigoSADI?: string): string {
  const { x, y } = pos;
  
  // Color y grosor según nivel de tensión
  const color = getColorByTension(tension);
  const strokeWidth = getStrokeWidthByTension(tension);
  
  // Contacto de conexión (punto de partida)
  const contact = `<circle cx="${x - SIZE / 2}" cy="${y}" r="4" fill="${color}"/>`;
  
  // Línea horizontal principal - color según tensión
  const line = `<line x1="${x - SIZE / 2}" y1="${y}" x2="${x + SIZE / 2 + EXTENSION}" y2="${y}" stroke="${color}" stroke-width="${strokeWidth}"/>`;
  
  // Flecha al final indicando dirección de la línea
  const arrow = `<path d="M ${x + SIZE / 2 + EXTENSION - 15} ${y - 5} L ${x + SIZE / 2 + EXTENSION} ${y} L ${x + SIZE / 2 + EXTENSION - 15} ${y + 5}" fill="${color}" stroke="${color}" stroke-width="2"/>`;
  
  // Etiquetas: destino, longitud y código SADI si existen
  let labelText = "";
  const labelParts: string[] = [];
  if (label) labelParts.push(label);
  if (longitud) labelParts.push(`(${longitud})`);
  if (codigoSADI) labelParts.push(codigoSADI);
  
  if (labelParts.length > 0) {
    labelText = `<text x="${x + SIZE / 2 + EXTENSION / 2}" y="${y - 12}" text-anchor="middle" font-size="10" font-weight="bold" fill="#000000">${labelParts.join(" - ")}</text>`;
  }

  return `${contact}${line}${arrow}${labelText}`;
}

