import { generateUnifilar } from "../src/generator";
import { writeFileSync } from "fs";
import { join } from "path";

// Ejemplo más complejo: subestación con doble barra
const config = {
  titulo: "Subestación Transener - 500kV",
  subestacion: "Zárate",
  nivelTension: "500kV / 220kV",
  barras: [
    { id: "B1_500", etiqueta: "Barra 1 - 500kV" },
    { id: "B2_500", etiqueta: "Barra 2 - 500kV" },
    { id: "B1_220", etiqueta: "Barra 1 - 220kV" },
  ],
  elementos: [
    // Líneas de transmisión 500kV
    { tipo: "interruptor", id: "BRK_L1", desde: "B1_500", hacia: "LINE_EZEIZA", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_L2", desde: "B2_500", hacia: "LINE_CAMPANA", estado: "cerrado" },
    
    // Transformadores 500kV -> 220kV
    { tipo: "interruptor", id: "BRK_T1", desde: "B1_500", hacia: "TR1", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_T1", desde: "B1_500", hacia: "TR1", estado: "cerrado" },
    { tipo: "transformador", id: "TR1", desde: "B1_500", hacia: "B1_220", nivelHacia: "220kV" },
    
    { tipo: "interruptor", id: "BRK_T2", desde: "B2_500", hacia: "TR2", estado: "cerrado" },
    { tipo: "transformador", id: "TR2", desde: "B2_500", hacia: "B1_220", nivelHacia: "220kV" },
    
    // Cargas y generadores en 220kV
    { tipo: "carga", id: "LOAD_220_1", desde: "B1_220" },
    { tipo: "carga", id: "LOAD_220_2", desde: "B1_220" },
    { tipo: "generador", id: "GEN_220", desde: "B1_220" },
  ],
};

const svg = generateUnifilar(config);

const outputPath = join(process.cwd(), "examples", "output", "example2.svg");
writeFileSync(outputPath, svg, "utf-8");

console.log(`✅ SVG generado exitosamente en: ${outputPath}`);
console.log(`\n📊 Configuración procesada:`);
console.log(`   - ${config.barras.length} barras`);
console.log(`   - ${config.elementos.length} elementos`);

