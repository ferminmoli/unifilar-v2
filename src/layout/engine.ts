import { UnifilarConfig, Layout, Position } from "../types";

const GRID_SIZE = 50;
const BUS_HEIGHT = 12;
const BUS_SPACING = 250;
const ELEMENT_SPACING = 120;
const BUS_START_Y = 70;
const ELEMENT_START_Y = 180;
const BUS_LENGTH = 200;

// Función helper para extraer nivel de tensión numérico
function getTensionLevel(tension?: string): number {
  if (!tension) return 0;
  const match = tension.match(/(\d+)/);
  return match ? parseInt(match[1]) : 0;
}

export function computeLayout(config: UnifilarConfig): Layout {
  const layout: Layout = {
    buses: {},
    elements: {},
    connections: [],
    bounds: { width: 0, height: 0 },
  };

  // Agrupar barras por nivel de tensión y ordenar de mayor a menor
  const barrasByTension: Record<string, typeof config.barras> = {};
  config.barras.forEach((barra) => {
    const tension = barra.tension || "0kV";
    if (!barrasByTension[tension]) {
      barrasByTension[tension] = [];
    }
    barrasByTension[tension].push(barra);
  });

  // Ordenar tensiones de mayor a menor
  const sortedTensions = Object.keys(barrasByTension).sort((a, b) => {
    return getTensionLevel(b) - getTensionLevel(a);
  });

  // Posicionar barras: mayor tensión arriba, menor abajo
  // Separación vertical entre niveles: 200px
  const LEVEL_SPACING = 200;
  const busStartX = 150;
  let currentY = BUS_START_Y;
  
  sortedTensions.forEach((tension, tensionIndex) => {
    const barrasNivel = barrasByTension[tension];
    barrasNivel.forEach((barra, index) => {
      const x = busStartX + index * BUS_SPACING;
      layout.buses[barra.id] = { x, y: currentY };
    });
    // Siguiente nivel más abajo
    currentY += LEVEL_SPACING;
  });

  // Agrupar elementos por barra de origen
  const elementsByBus: Record<string, typeof config.elementos> = {};
  
  config.elementos.forEach((elemento) => {
    const fromBus = elemento.desde;
    if (!elementsByBus[fromBus]) {
      elementsByBus[fromBus] = [];
    }
    elementsByBus[fromBus].push(elemento);
  });

  // Posicionar elementos debajo de cada barra
  let maxY = currentY + ELEMENT_START_Y;
  
  Object.entries(elementsByBus).forEach(([busId, elements]) => {
    const busPos = layout.buses[busId];
    if (!busPos) return;
    
    const busX = busPos.x;
    const startY = busPos.y + ELEMENT_START_Y;
    
    elements.forEach((element, index) => {
      const x = busX;
      const y = startY + index * ELEMENT_SPACING;
      
      // Tamaños ajustados para los nuevos símbolos
      layout.elements[element.id] = {
        x,
        y,
        width: 60,
        height: 60,
      };
      
      maxY = Math.max(maxY, y + ELEMENT_SPACING);
    });
  });

  // Calcular conexiones
  config.elementos.forEach((elemento) => {
    const fromBus = layout.buses[elemento.desde];
    if (!fromBus) return;

    const elementPos = layout.elements[elemento.id];
    if (!elementPos) return;

    // Conexión vertical desde la barra al elemento (ajustada para nueva altura de barra)
    const path = `M ${fromBus.x} ${fromBus.y + BUS_HEIGHT / 2} L ${elementPos.x} ${elementPos.y}`;
    layout.connections.push({
      from: elemento.desde,
      to: elemento.id,
      path,
    });

    // Si el elemento tiene un 'hacia', conectar hacia allí
    if ("hacia" in elemento && elemento.hacia) {
      const toBus = layout.buses[elemento.hacia];
      const toElement = layout.elements[elemento.hacia];
      
      if (toBus) {
        // Conecta a una barra: conexión horizontal desde el elemento a la barra destino
        const path2 = `M ${elementPos.x} ${elementPos.y} L ${toBus.x} ${elementPos.y} L ${toBus.x} ${toBus.y + BUS_HEIGHT / 2}`;
        layout.connections.push({
          from: elemento.id,
          to: elemento.hacia,
          path: path2,
        });
      } else if (toElement) {
        // Conecta a otro elemento: línea horizontal directa
        const midX = (elementPos.x + toElement.x) / 2;
        const path2 = `M ${elementPos.x} ${elementPos.y} L ${midX} ${elementPos.y} L ${midX} ${toElement.y} L ${toElement.x} ${toElement.y}`;
        layout.connections.push({
          from: elemento.id,
          to: elemento.hacia,
          path: path2,
        });
      } else {
        // Es una línea que va a otra subestación (extiende horizontalmente más)
        const lineEndX = elementPos.x + 250;
        const path2 = `M ${elementPos.x} ${elementPos.y} L ${lineEndX} ${elementPos.y}`;
        layout.connections.push({
          from: elemento.id,
          to: elemento.hacia,
          path: path2,
        });
        layout.bounds.width = Math.max(layout.bounds.width, lineEndX + 150);
      }
    }
  });

  // Calcular dimensiones finales (con más margen)
  const maxX = Math.max(
    ...Object.values(layout.buses).map((b) => b.x + BUS_SPACING),
    ...Object.values(layout.elements).map((e) => (e.x || 0) + (e.width || 0) + 250)
  );

  layout.bounds = {
    width: maxX + 150,
    height: maxY + 120,
  };

  return layout;
}

