import { UnifilarConfig, Element } from "./types";
import { validateConfig } from "./parser/schema";
import { computeLayout } from "./layout/engine";
import {
  drawBus,
  drawBreaker,
  drawDisconnector,
  drawTransformer,
  drawLine,
  drawLoad,
  drawGenerator,
} from "./symbols";
import { getColorByTension, getStrokeWidthByTension } from "./utils/colors";

export function generateUnifilar(config: unknown): string {
  const validatedConfig = validateConfig(config);
  const layout = computeLayout(validatedConfig);

  const svgParts: string[] = [];

  // Encabezado SVG
  svgParts.push(
    `<svg width="${layout.bounds.width}" height="${layout.bounds.height}" xmlns="http://www.w3.org/2000/svg">`
  );

  // Estilos mejorados según estándar NOA
  svgParts.push(`
    <defs>
      <style>
        .bus-label { 
          font-size: 13px; 
          fill: #1a1a1a; 
          font-weight: bold; 
          font-family: Arial, sans-serif;
        }
        .element-label { 
          font-size: 11px; 
          fill: #333333; 
          font-weight: 500;
          font-family: Arial, sans-serif;
        }
        .connection-line { 
          stroke: #0066CC; 
          stroke-width: 3; 
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .title-text {
          font-family: Arial, sans-serif;
          font-weight: bold;
        }
        .subtitle-text {
          font-family: Arial, sans-serif;
        }
      </style>
    </defs>
  `);

  // Título si existe (mejor formato)
  if (validatedConfig.titulo) {
    svgParts.push(
      `<text x="${layout.bounds.width / 2}" y="25" text-anchor="middle" font-size="18" class="title-text" fill="#000000">${validatedConfig.titulo}</text>`
    );
  }

  // Información de subestación y nivel de tensión
  if (validatedConfig.subestacion || validatedConfig.nivelTension) {
    const info = [validatedConfig.subestacion, validatedConfig.nivelTension]
      .filter(Boolean)
      .join(" - ");
    svgParts.push(
      `<text x="${layout.bounds.width / 2}" y="42" text-anchor="middle" font-size="13" class="subtitle-text" fill="#444444">${info}</text>`
    );
  }

  // Grupo para conexiones (se dibujan primero para que queden detrás)
  // Crear mapa de tensiones por elemento/barra para colorear conexiones
  const tensionMap: Record<string, string> = {};
  validatedConfig.barras.forEach((barra) => {
    if (barra.tension) tensionMap[barra.id] = barra.tension;
  });
  validatedConfig.elementos.forEach((elemento) => {
    if ("tension" in elemento && elemento.tension) {
      tensionMap[elemento.id] = elemento.tension;
      if ("desde" in elemento) tensionMap[elemento.desde] = elemento.tension;
    }
  });

  svgParts.push(`<g id="connections">`);
  layout.connections.forEach((conn) => {
    // Obtener tensión del elemento origen o destino
    const tension = tensionMap[conn.from] || tensionMap[conn.to];
    const color = tension ? getColorByTension(tension) : "#0066CC";
    const strokeWidth = tension ? getStrokeWidthByTension(tension) : 3;
    svgParts.push(`<path d="${conn.path}" stroke="${color}" stroke-width="${strokeWidth}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  });
  svgParts.push(`</g>`);

  // Grupo para barras
  svgParts.push(`<g id="buses">`);
  validatedConfig.barras.forEach((barra) => {
    const pos = layout.buses[barra.id];
    if (pos) {
      // Usar longitud de barra más larga para mejor visibilidad, con color según tensión
      svgParts.push(drawBus(pos, 250, barra.tension));
      // Etiqueta de la barra (ajustada para nueva altura)
      if (barra.etiqueta) {
        svgParts.push(
          `<text x="${pos.x}" y="${pos.y - 15}" text-anchor="middle" class="bus-label">${barra.etiqueta}</text>`
        );
      }
    }
  });
  svgParts.push(`</g>`);

  // Grupo para elementos
  svgParts.push(`<g id="elements">`);
  validatedConfig.elementos.forEach((elemento) => {
    const pos = layout.elements[elemento.id];
    if (!pos) return;

    let symbol = "";
    switch (elemento.tipo) {
      case "interruptor":
        symbol = drawBreaker(
          pos,
          elemento.estado === "abierto" ? "open" : elemento.estado === "falla" ? "fault" : "closed"
        );
        break;
      case "seccionador":
        symbol = drawDisconnector(
          pos,
          elemento.estado === "abierto" ? "open" : elemento.estado === "falla" ? "fault" : "closed"
        );
        break;
      case "transformador":
        symbol = drawTransformer(pos, elemento.nivelHacia, elemento.potencia || elemento.valor, elemento.tension);
        break;
      case "linea":
        symbol = drawLine(pos, elemento.hacia, elemento.longitud || elemento.valor, elemento.tension, elemento.codigoSADI);
        break;
      case "carga":
        symbol = drawLoad(pos, elemento.potencia || elemento.valor, elemento.tension);
        break;
      case "generador":
        symbol = drawGenerator(pos, elemento.potencia || elemento.valor, elemento.tipoGen, elemento.tension);
        break;
    }

    svgParts.push(symbol);

    // Etiqueta del elemento según estándar IEC 81346
    let labelText = elemento.id;
    const labelParts: string[] = [elemento.id];
    
    // Agregar código SADI si existe (para líneas)
    if ("codigoSADI" in elemento && elemento.codigoSADI) {
      labelParts.push(elemento.codigoSADI);
    }
    
    // Agregar potencia si existe (excepto transformadores que ya la muestran en el símbolo)
    if ("potencia" in elemento && elemento.potencia && elemento.tipo !== "transformador") {
      labelParts.push(`(${elemento.potencia})`);
    }
    
    // Agregar valor si existe y no hay potencia
    if ("valor" in elemento && elemento.valor && !("potencia" in elemento && elemento.potencia)) {
      labelParts.push(`(${elemento.valor})`);
    }
    
    labelText = labelParts.join(" ");
    
    svgParts.push(
      `<text x="${pos.x}" y="${pos.y + (pos.height || 60) + 18}" text-anchor="middle" class="element-label">${labelText}</text>`
    );
  });
  svgParts.push(`</g>`);

  // Cerrar SVG
  svgParts.push(`</svg>`);

  return svgParts.join("\n");
}

