/**
 * Utilidades para colores según estándar CAMMESA/Transener
 * Colores por nivel de tensión según normativa
 */

export function getColorByTension(tension?: string): string {
  if (!tension) return "#0066CC"; // Azul por defecto (220kV)
  
  const tensionNum = parseInt(tension.replace("kV", "").trim());
  
  // Según estándar CAMMESA/Transener
  if (tensionNum >= 500) return "#FF0000"; // Rojo - 500kV
  if (tensionNum >= 345) return "#800020"; // Bordó - 345kV
  if (tensionNum >= 220) return "#0066CC"; // Azul - 220kV
  if (tensionNum >= 132) return "#FFD700"; // Amarillo - 132kV
  if (tensionNum >= 66) return "#FF8C00";  // Naranja - 66kV
  if (tensionNum >= 33) return "#008000";  // Verde - 33kV
  return "#87CEEB"; // Celeste - 13.2kV y menores
}

export function getStrokeWidthByTension(tension?: string): number {
  if (!tension) return 3;
  
  const tensionNum = parseInt(tension.replace("kV", "").trim());
  
  // Grosor según nivel de tensión
  if (tensionNum >= 500) return 6; // Muy grueso - 500kV
  if (tensionNum >= 345) return 5; // Muy grueso - 345kV
  if (tensionNum >= 220) return 4; // Grueso - 220kV
  if (tensionNum >= 132) return 3; // Medio - 132kV
  if (tensionNum >= 66) return 3;  // Medio - 66kV
  if (tensionNum >= 33) return 2.5; // Delgado - 33kV
  return 2; // Delgado - 13.2kV y menores
}

export function getDarkerColor(color: string, factor: number = 0.2): string {
  // Convierte hex a RGB, oscurece y vuelve a hex
  const hex = color.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  const newR = Math.max(0, Math.floor(r * (1 - factor)));
  const newG = Math.max(0, Math.floor(g * (1 - factor)));
  const newB = Math.max(0, Math.floor(b * (1 - factor)));
  
  return `#${newR.toString(16).padStart(2, "0")}${newG.toString(16).padStart(2, "0")}${newB.toString(16).padStart(2, "0")}`;
}

