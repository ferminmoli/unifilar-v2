import { Position } from "../types";

const SIZE = 50;
const BOX_SIZE = 28;

export function drawBreaker(
  pos: Position,
  status: "open" | "closed" | "fault" = "closed"
): string {
  const { x, y } = pos;
  const centerX = x;
  const centerY = y;
  
  // Según estándar NOA: sin relleno de color, solo el símbolo cambia
  let strokeColor = "#000000";
  if (status === "open") {
    strokeColor = "#FF0000"; // Solo el borde y símbolo en rojo
  }
  if (status === "fault") {
    strokeColor = "#FF8800";
  }

  // Caja rectangular del interruptor - sin relleno según estándar NOA
  const box = `<rect x="${centerX - BOX_SIZE / 2}" y="${centerY - BOX_SIZE / 2}" width="${BOX_SIZE}" height="${BOX_SIZE}" fill="none" stroke="${strokeColor}" stroke-width="2.5"/>`;
  
  // Contactos en los extremos (negros siempre)
  const contact1 = `<circle cx="${centerX - SIZE / 2}" cy="${centerY}" r="4" fill="#000000"/>`;
  const contact2 = `<circle cx="${centerX + SIZE / 2}" cy="${centerY}" r="4" fill="#000000"/>`;
  
  // Líneas de conexión desde los contactos a la caja (negras)
  const line1 = `<line x1="${centerX - SIZE / 2}" y1="${centerY}" x2="${centerX - BOX_SIZE / 2}" y2="${centerY}" stroke="#000000" stroke-width="3"/>`;
  const line2 = `<line x1="${centerX + SIZE / 2}" y1="${centerY}" x2="${centerX + BOX_SIZE / 2}" y2="${centerY}" stroke="#000000" stroke-width="3"/>`;
  
  // Símbolo interno: X para abierto, línea para cerrado
  let symbol = "";
  if (status === "closed") {
    // Línea horizontal cuando está cerrado
    symbol = `<line x1="${centerX - BOX_SIZE / 3}" y1="${centerY}" x2="${centerX + BOX_SIZE / 3}" y2="${centerY}" stroke="${strokeColor}" stroke-width="3"/>`;
  } else {
    // X cuando está abierto
    symbol = `<line x1="${centerX - BOX_SIZE / 3}" y1="${centerY - BOX_SIZE / 3}" x2="${centerX + BOX_SIZE / 3}" y2="${centerY + BOX_SIZE / 3}" stroke="${strokeColor}" stroke-width="3"/>
              <line x1="${centerX - BOX_SIZE / 3}" y1="${centerY + BOX_SIZE / 3}" x2="${centerX + BOX_SIZE / 3}" y2="${centerY - BOX_SIZE / 3}" stroke="${strokeColor}" stroke-width="3"/>`;
  }

  return `${contact1}${contact2}${line1}${box}${symbol}${line2}`;
}

