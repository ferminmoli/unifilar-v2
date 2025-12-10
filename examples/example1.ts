import { generateUnifilar } from "../src/generator";
import { writeFileSync } from "fs";
import { join } from "path";

const config = {
  titulo: "Diagrama Unifilar - Ejemplo 1",
  subestacion: "Ezeiza",
  nivelTension: "500kV",
  barras: [
    { id: "B1", etiqueta: "Barra 1" },
    { id: "B2", etiqueta: "Barra 2" },
  ],
  elementos: [
    { tipo: "interruptor", id: "BRK1", desde: "B1", hacia: "LINE1", estado: "cerrado" },
    { tipo: "seccionador", id: "DS1", desde: "B1", hacia: "TR1", estado: "cerrado" },
    { tipo: "transformador", id: "TR1", desde: "B1", hacia: "B2", nivelHacia: "132kV" },
    { tipo: "linea", id: "LINE1", desde: "B1", hacia: "ET Zárate" },
    { tipo: "carga", id: "LOAD1", desde: "B2" },
    { tipo: "generador", id: "GEN1", desde: "B2" },
  ],
};

const svg = generateUnifilar(config);

// Guardar el SVG
const outputPath = join(process.cwd(), "examples", "output", "example1.svg");
writeFileSync(outputPath, svg, "utf-8");

console.log(`✅ SVG generado exitosamente en: ${outputPath}`);
console.log(`\n📊 Configuración procesada:`);
console.log(`   - ${config.barras.length} barras`);
console.log(`   - ${config.elementos.length} elementos`);

