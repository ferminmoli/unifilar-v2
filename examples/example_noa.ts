import { generateUnifilar } from "../src/generator";
import { writeFileSync } from "fs";
import { join } from "path";

// Ejemplo complejo: Subestación NOA (Noroeste Argentino)
// Representa una subestación típica con múltiples niveles de tensión
// Nomenclatura según IEC 81346: Q (interruptores), DS (seccionadores), T (transformadores), G (generadores), L (cargas), B (barras)
const config = {
  titulo: "Subestación NOA - Sistema de Transmisión",
  subestacion: "EL BRACHO",
  nivelTension: "500kV / 220kV / 132kV",
  barras: [
    // Nivel 500kV - Doble barra (color rojo según CAMMESA)
    { id: "B1_500", etiqueta: "Barra 1 - 500kV", tension: "500kV" },
    { id: "B2_500", etiqueta: "Barra 2 - 500kV", tension: "500kV" },
    
    // Nivel 220kV - Doble barra (color azul según CAMMESA)
    { id: "B1_220", etiqueta: "Barra 1 - 220kV", tension: "220kV" },
    { id: "B2_220", etiqueta: "Barra 2 - 220kV", tension: "220kV" },
    
    // Nivel 132kV (color amarillo según CAMMESA)
    { id: "B1_132", etiqueta: "Barra 1 - 132kV", tension: "132kV" },
  ],
  elementos: [
    // ===== LÍNEAS DE TRANSMISIÓN 500kV =====
    // Línea L1 hacia Tucumán (5L045 según SADI)
    { tipo: "seccionador", id: "DS1", desde: "B1_500", hacia: "L1", estado: "cerrado", tension: "500kV" },
    { tipo: "interruptor", id: "Q1", desde: "B1_500", hacia: "L1", estado: "cerrado", tension: "500kV" },
    { tipo: "seccionador", id: "DS2", desde: "B1_500", hacia: "L1", estado: "cerrado", tension: "500kV" },
    { tipo: "linea", id: "L1", desde: "B1_500", hacia: "a TUCUMAN", longitud: "136 km", tension: "500kV", codigoSADI: "5L045" },
    
    // Línea L2 hacia Salta
    { tipo: "seccionador", id: "DS3", desde: "B2_500", hacia: "L2", estado: "cerrado", tension: "500kV" },
    { tipo: "interruptor", id: "Q2", desde: "B2_500", hacia: "L2", estado: "cerrado", tension: "500kV" },
    { tipo: "seccionador", id: "DS4", desde: "B2_500", hacia: "L2", estado: "cerrado", tension: "500kV" },
    { tipo: "linea", id: "L2", desde: "B2_500", hacia: "a SALTA", longitud: "259 km", tension: "500kV", codigoSADI: "5L046" },
    
    // Línea L3 hacia Jujuy
    { tipo: "seccionador", id: "DS5", desde: "B1_500", hacia: "L3", estado: "cerrado", tension: "500kV" },
    { tipo: "interruptor", id: "Q3", desde: "B1_500", hacia: "L3", estado: "cerrado", tension: "500kV" },
    { tipo: "linea", id: "L3", desde: "B1_500", hacia: "a JUJUY", longitud: "147 km", tension: "500kV", codigoSADI: "5L047" },
    
    // ===== TRANSFORMADORES 500kV -> 220kV =====
    // Transformador T1: B1_500 -> B1_220 (2x150 MVA)
    { tipo: "seccionador", id: "DS6", desde: "B1_500", hacia: "T1", estado: "cerrado", tension: "500kV" },
    { tipo: "interruptor", id: "Q4", desde: "B1_500", hacia: "T1", estado: "cerrado", tension: "500kV" },
    { tipo: "transformador", id: "T1", desde: "B1_500", hacia: "B1_220", nivelHacia: "220kV", potencia: "2x150 MVA", tension: "500kV" },
    { tipo: "interruptor", id: "Q5", desde: "B1_220", hacia: "T1", estado: "cerrado", tension: "220kV" },
    
    // Transformador T2: B2_500 -> B2_220 (2x150 MVA)
    { tipo: "seccionador", id: "DS7", desde: "B2_500", hacia: "T2", estado: "cerrado", tension: "500kV" },
    { tipo: "interruptor", id: "Q6", desde: "B2_500", hacia: "T2", estado: "cerrado", tension: "500kV" },
    { tipo: "transformador", id: "T2", desde: "B2_500", hacia: "B2_220", nivelHacia: "220kV", potencia: "2x150 MVA", tension: "500kV" },
    { tipo: "interruptor", id: "Q7", desde: "B2_220", hacia: "T2", estado: "cerrado", tension: "220kV" },
    
    // Transformador T3: B1_500 -> B2_220 (reserva, 2x150 MVA)
    { tipo: "seccionador", id: "DS8", desde: "B1_500", hacia: "T3", estado: "abierto", tension: "500kV" },
    { tipo: "interruptor", id: "Q8", desde: "B1_500", hacia: "T3", estado: "abierto", tension: "500kV" },
    { tipo: "transformador", id: "T3", desde: "B1_500", hacia: "B2_220", nivelHacia: "220kV", potencia: "2x150 MVA", tension: "500kV" },
    { tipo: "interruptor", id: "Q9", desde: "B2_220", hacia: "T3", estado: "abierto", tension: "220kV" },
    
    // ===== LÍNEAS DE TRANSMISIÓN 220kV =====
    // Línea L4 hacia Catamarca
    { tipo: "seccionador", id: "DS9", desde: "B1_220", hacia: "L4", estado: "cerrado", tension: "220kV" },
    { tipo: "interruptor", id: "Q10", desde: "B1_220", hacia: "L4", estado: "cerrado", tension: "220kV" },
    { tipo: "seccionador", id: "DS10", desde: "B1_220", hacia: "L4", estado: "cerrado", tension: "220kV" },
    { tipo: "linea", id: "L4", desde: "B1_220", hacia: "a CATAMARCA", longitud: "119 km", tension: "220kV", codigoSADI: "5L048" },
    
    // Línea L5 hacia La Rioja
    { tipo: "seccionador", id: "DS11", desde: "B2_220", hacia: "L5", estado: "cerrado", tension: "220kV" },
    { tipo: "interruptor", id: "Q11", desde: "B2_220", hacia: "L5", estado: "cerrado", tension: "220kV" },
    { tipo: "linea", id: "L5", desde: "B2_220", hacia: "a LA RIOJA", longitud: "86 km", tension: "220kV", codigoSADI: "5L049" },
    
    // Línea L6 hacia Santiago del Estero
    { tipo: "seccionador", id: "DS12", desde: "B1_220", hacia: "L6", estado: "cerrado", tension: "220kV" },
    { tipo: "interruptor", id: "Q12", desde: "B1_220", hacia: "L6", estado: "cerrado", tension: "220kV" },
    { tipo: "linea", id: "L6", desde: "B1_220", hacia: "a SANTIAGO", longitud: "95 km", tension: "220kV", codigoSADI: "5L050" },
    
    // ===== TRANSFORMADORES 220kV -> 132kV =====
    // Transformador T4: B1_220 -> B1_132 (3x30 MVA)
    { tipo: "seccionador", id: "DS13", desde: "B1_220", hacia: "T4", estado: "cerrado", tension: "220kV" },
    { tipo: "interruptor", id: "Q13", desde: "B1_220", hacia: "T4", estado: "cerrado", tension: "220kV" },
    { tipo: "transformador", id: "T4", desde: "B1_220", hacia: "B1_132", nivelHacia: "132kV", potencia: "3x30 MVA", tension: "220kV" },
    { tipo: "interruptor", id: "Q14", desde: "B1_132", hacia: "T4", estado: "cerrado", tension: "132kV" },
    
    // Transformador T5: B2_220 -> B1_132 (3x30 MVA)
    { tipo: "seccionador", id: "DS14", desde: "B2_220", hacia: "T5", estado: "cerrado", tension: "220kV" },
    { tipo: "interruptor", id: "Q15", desde: "B2_220", hacia: "T5", estado: "cerrado", tension: "220kV" },
    { tipo: "transformador", id: "T5", desde: "B2_220", hacia: "B1_132", nivelHacia: "132kV", potencia: "3x30 MVA", tension: "220kV" },
    { tipo: "interruptor", id: "Q16", desde: "B1_132", hacia: "T5", estado: "cerrado", tension: "132kV" },
    
    // ===== CARGAS Y GENERADORES 132kV =====
    // Cargas industriales
    { tipo: "carga", id: "LOAD1", desde: "B1_132", potencia: "10 MW", tension: "132kV" },
    { tipo: "carga", id: "LOAD2", desde: "B1_132", potencia: "8 MW", tension: "132kV" },
    { tipo: "carga", id: "LOAD3", desde: "B1_132", potencia: "9.5 MW", tension: "132kV" },
    
    // Generadores (hidroeléctricas)
    { tipo: "generador", id: "G1", desde: "B1_132", potencia: "150 MW", tipoGen: "HIDRO", tension: "132kV" },
    { tipo: "generador", id: "G2", desde: "B1_132", potencia: "120 MW", tipoGen: "HIDRO", tension: "132kV" },
    
    // ===== TRANSFERENCIA ENTRE BARRAS 220kV =====
    // Interruptor de acoplamiento AC1 entre barras 220kV
    { tipo: "seccionador", id: "DS15", desde: "B1_220", hacia: "AC1", estado: "cerrado", tension: "220kV" },
    { tipo: "interruptor", id: "Q17", desde: "B1_220", hacia: "B2_220", estado: "abierto", tension: "220kV" },
    { tipo: "seccionador", id: "DS16", desde: "B2_220", hacia: "AC1", estado: "cerrado", tension: "220kV" },
    
    // ===== TRANSFERENCIA ENTRE BARRAS 500kV =====
    // Interruptor de acoplamiento AC2 entre barras 500kV
    { tipo: "seccionador", id: "DS17", desde: "B1_500", hacia: "AC2", estado: "cerrado", tension: "500kV" },
    { tipo: "interruptor", id: "Q18", desde: "B1_500", hacia: "B2_500", estado: "abierto", tension: "500kV" },
    { tipo: "seccionador", id: "DS18", desde: "B2_500", hacia: "AC2", estado: "cerrado", tension: "500kV" },
  ],
};

const svg = generateUnifilar(config);

const outputPath = join(process.cwd(), "examples", "output", "example_noa.svg");
writeFileSync(outputPath, svg, "utf-8");

console.log(`✅ SVG generado exitosamente en: ${outputPath}`);
console.log(`\n📊 Configuración procesada:`);
console.log(`   - ${config.barras.length} barras`);
console.log(`   - ${config.elementos.length} elementos`);
console.log(`\n🔌 Niveles de tensión:`);
console.log(`   - 500kV: ${config.barras.filter(b => b.id.includes('500')).length} barras`);
console.log(`   - 220kV: ${config.barras.filter(b => b.id.includes('220')).length} barras`);
console.log(`   - 132kV: ${config.barras.filter(b => b.id.includes('132')).length} barras`);
console.log(`\n⚡ Elementos:`);
console.log(`   - Interruptores: ${config.elementos.filter(e => e.tipo === 'interruptor').length}`);
console.log(`   - Seccionadores: ${config.elementos.filter(e => e.tipo === 'seccionador').length}`);
console.log(`   - Transformadores: ${config.elementos.filter(e => e.tipo === 'transformador').length}`);
console.log(`   - Líneas: ${config.elementos.filter(e => e.tipo === 'linea').length}`);
console.log(`   - Cargas: ${config.elementos.filter(e => e.tipo === 'carga').length}`);
console.log(`   - Generadores: ${config.elementos.filter(e => e.tipo === 'generador').length}`);

