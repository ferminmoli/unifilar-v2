import { Position } from "../types";
import { getColorByTension, getStrokeWidthByTension } from "../utils/colors";

const SIZE = 60;
const CIRCLE_RADIUS = 18;
const CONNECTION_LENGTH = 20;

export function drawTransformer(pos: Position, levelTo?: string, potencia?: string, tension?: string): string {
  const { x, y } = pos;
  const centerX = x;
  const centerY = y;

  // Color y grosor según nivel de tensión
  const color = getColorByTension(tension);
  const strokeWidth = getStrokeWidthByTension(tension);

  // Líneas de conexión desde los extremos - color según tensión
  const line1 = `<line x1="${centerX - SIZE / 2 - CONNECTION_LENGTH}" y1="${centerY}" x2="${centerX - SIZE / 2}" y2="${centerY}" stroke="${color}" stroke-width="${strokeWidth}"/>`;
  const line2 = `<line x1="${centerX + SIZE / 2}" y1="${centerY}" x2="${centerX + SIZE / 2 + CONNECTION_LENGTH}" y2="${centerY}" stroke="${color}" stroke-width="${strokeWidth}"/>`;

  // Dos círculos representando los devanados primario y secundario
  const circle1 = `<circle cx="${centerX - SIZE / 4}" cy="${centerY}" r="${CIRCLE_RADIUS}" fill="none" stroke="#000000" stroke-width="3"/>`;
  const circle2 = `<circle cx="${centerX + SIZE / 4}" cy="${centerY}" r="${CIRCLE_RADIUS}" fill="none" stroke="#000000" stroke-width="3"/>`;
  
  // Líneas de conexión desde los círculos a las líneas externas
  const line1Inner = `<line x1="${centerX - SIZE / 4 - CIRCLE_RADIUS}" y1="${centerY}" x2="${centerX - SIZE / 2}" y2="${centerY}" stroke="${color}" stroke-width="${strokeWidth}"/>`;
  const line2Inner = `<line x1="${centerX + SIZE / 4 + CIRCLE_RADIUS}" y1="${centerY}" x2="${centerX + SIZE / 2}" y2="${centerY}" stroke="${color}" stroke-width="${strokeWidth}"/>`;

  // Contactos en los extremos
  const contact1 = `<circle cx="${centerX - SIZE / 2 - CONNECTION_LENGTH}" cy="${centerY}" r="4" fill="${color}"/>`;
  const contact2 = `<circle cx="${centerX + SIZE / 2 + CONNECTION_LENGTH}" cy="${centerY}" r="4" fill="${color}"/>`;

  // Etiquetas: nivel de tensión y potencia si existen
  let labels = "";
  if (levelTo || potencia) {
    const labelText = [potencia, levelTo].filter(Boolean).join(" / ");
    labels = `<text x="${centerX}" y="${centerY + SIZE / 2 + 18}" text-anchor="middle" font-size="10" font-weight="bold" fill="#333333">${labelText}</text>`;
  }

  return `${contact1}${line1}${line1Inner}${circle1}${circle2}${line2Inner}${line2}${contact2}${labels}`;
}

