import { Position } from "../types";

const SIZE = 50;
const BLADE_LENGTH = 20;

export function drawDisconnector(
  pos: Position,
  status: "open" | "closed" | "fault" = "closed"
): string {
  const { x, y } = pos;
  const centerX = x;
  const centerY = y;
  
  let strokeColor = "#000000";
  if (status === "open") strokeColor = "#FF0000";
  if (status === "fault") strokeColor = "#FF8800";

  // Contacto fijo izquierdo (punto de conexión)
  const contact1 = `<circle cx="${centerX - SIZE / 2}" cy="${centerY}" r="4" fill="#000000"/>`;
  
  // Línea desde el contacto fijo
  const lineFromContact = `<line x1="${centerX - SIZE / 2}" y1="${centerY}" x2="${centerX - SIZE / 3}" y2="${centerY}" stroke="#000000" stroke-width="3"/>`;
  
  // Contacto móvil (cuchilla) - punto de conexión derecho
  const contact2 = `<circle cx="${centerX + SIZE / 2}" cy="${centerY}" r="4" fill="#000000"/>`;
  
  // Línea desde el contacto móvil
  const lineToContact = `<line x1="${centerX + SIZE / 3}" y1="${centerY}" x2="${centerX + SIZE / 2}" y2="${centerY}" stroke="#000000" stroke-width="3"/>`;
  
  // Cuchilla del seccionador - más simple según estándar NOA
  let blade = "";
  if (status === "closed") {
    // Cuchilla horizontal (cerrada) - línea simple
    blade = `<line x1="${centerX - SIZE / 3}" y1="${centerY}" x2="${centerX + SIZE / 3}" y2="${centerY}" stroke="${strokeColor}" stroke-width="3"/>`;
  } else {
    // Cuchilla vertical (abierta) - se levanta, más simple
    blade = `<line x1="${centerX + SIZE / 3}" y1="${centerY}" x2="${centerX + SIZE / 3}" y2="${centerY - BLADE_LENGTH}" stroke="${strokeColor}" stroke-width="3"/>`;
  }

  return `${contact1}${lineFromContact}${blade}${lineToContact}${contact2}`;
}

