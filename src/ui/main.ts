import { generateUnifilar } from '../generator';
import { validateConfig } from '../parser/schema';

const jsonEditor = document.getElementById('jsonEditor') as HTMLTextAreaElement;
const svgViewer = document.getElementById('svgViewer') as HTMLDivElement;
const statusBadge = document.getElementById('statusBadge') as HTMLSpanElement;
const errorContainer = document.getElementById('errorContainer') as HTMLDivElement;
const formatBtn = document.getElementById('formatBtn') as HTMLButtonElement;
const resetBtn = document.getElementById('resetBtn') as HTMLButtonElement;
const loadNoaBtn = document.getElementById('loadNoaBtn') as HTMLButtonElement;
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;

// Controles de zoom y pantalla completa
const zoomInBtn = document.getElementById('zoomInBtn') as HTMLButtonElement;
const zoomOutBtn = document.getElementById('zoomOutBtn') as HTMLButtonElement;
const zoomFitBtn = document.getElementById('zoomFitBtn') as HTMLButtonElement;
const fullscreenBtn = document.getElementById('fullscreenBtn') as HTMLButtonElement;
const fullscreenOverlay = document.getElementById('fullscreenOverlay') as HTMLDivElement;
const fullscreenViewer = document.getElementById('fullscreenViewer') as HTMLDivElement;
const fullscreenTitle = document.getElementById('fullscreenTitle') as HTMLHeadingElement;
const closeFullscreenBtn = document.getElementById('closeFullscreenBtn') as HTMLButtonElement;
const fsZoomInBtn = document.getElementById('fsZoomInBtn') as HTMLButtonElement;
const fsZoomOutBtn = document.getElementById('fsZoomOutBtn') as HTMLButtonElement;
const fsZoomFitBtn = document.getElementById('fsZoomFitBtn') as HTMLButtonElement;

let currentZoom = 1;
let fsZoom = 1;

// Ejemplo por defecto
const defaultConfig = {
  titulo: "Diagrama Unifilar - Ejemplo",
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

// Configuración compleja del NOA
const noaConfig = {
  titulo: "Subestación NOA - Sistema de Transmisión",
  subestacion: "NOA - Noroeste Argentino",
  nivelTension: "500kV / 220kV / 132kV",
  barras: [
    { id: "B1_500", etiqueta: "Barra 1 - 500kV" },
    { id: "B2_500", etiqueta: "Barra 2 - 500kV" },
    { id: "B1_220", etiqueta: "Barra 1 - 220kV" },
    { id: "B2_220", etiqueta: "Barra 2 - 220kV" },
    { id: "B1_132", etiqueta: "Barra 1 - 132kV" },
  ],
  elementos: [
    { tipo: "interruptor", id: "BRK_L_TUC", desde: "B1_500", hacia: "LINE_TUCUMAN", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_L_TUC", desde: "B1_500", hacia: "LINE_TUCUMAN", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_L_SAL", desde: "B2_500", hacia: "LINE_SALTA", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_L_SAL", desde: "B2_500", hacia: "LINE_SALTA", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_L_JUJ", desde: "B1_500", hacia: "LINE_JUJUY", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_T1_500", desde: "B1_500", hacia: "TR1_500_220", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_T1_500", desde: "B1_500", hacia: "TR1_500_220", estado: "cerrado" },
    { tipo: "transformador", id: "TR1_500_220", desde: "B1_500", hacia: "B1_220", nivelHacia: "220kV" },
    { tipo: "interruptor", id: "BRK_T1_220", desde: "B1_220", hacia: "TR1_500_220", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_T2_500", desde: "B2_500", hacia: "TR2_500_220", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_T2_500", desde: "B2_500", hacia: "TR2_500_220", estado: "cerrado" },
    { tipo: "transformador", id: "TR2_500_220", desde: "B2_500", hacia: "B2_220", nivelHacia: "220kV" },
    { tipo: "interruptor", id: "BRK_T2_220", desde: "B2_220", hacia: "TR2_500_220", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_T3_500", desde: "B1_500", hacia: "TR3_500_220", estado: "abierto" },
    { tipo: "seccionador", id: "DS_T3_500", desde: "B1_500", hacia: "TR3_500_220", estado: "abierto" },
    { tipo: "transformador", id: "TR3_500_220", desde: "B1_500", hacia: "B2_220", nivelHacia: "220kV" },
    { tipo: "interruptor", id: "BRK_T3_220", desde: "B2_220", hacia: "TR3_500_220", estado: "abierto" },
    { tipo: "interruptor", id: "BRK_L_CAT", desde: "B1_220", hacia: "LINE_CATAMARCA", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_L_CAT", desde: "B1_220", hacia: "LINE_CATAMARCA", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_L_LAR", desde: "B2_220", hacia: "LINE_RIOJA", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_L_SDE", desde: "B1_220", hacia: "LINE_SANTIAGO", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_T4_220", desde: "B1_220", hacia: "TR4_220_132", estado: "cerrado" },
    { tipo: "seccionador", id: "DS_T4_220", desde: "B1_220", hacia: "TR4_220_132", estado: "cerrado" },
    { tipo: "transformador", id: "TR4_220_132", desde: "B1_220", hacia: "B1_132", nivelHacia: "132kV" },
    { tipo: "interruptor", id: "BRK_T4_132", desde: "B1_132", hacia: "TR4_220_132", estado: "cerrado" },
    { tipo: "interruptor", id: "BRK_T5_220", desde: "B2_220", hacia: "TR5_220_132", estado: "cerrado" },
    { tipo: "transformador", id: "TR5_220_132", desde: "B2_220", hacia: "B1_132", nivelHacia: "132kV" },
    { tipo: "interruptor", id: "BRK_T5_132", desde: "B1_132", hacia: "TR5_220_132", estado: "cerrado" },
    { tipo: "carga", id: "CARGA_IND_1", desde: "B1_132" },
    { tipo: "carga", id: "CARGA_IND_2", desde: "B1_132" },
    { tipo: "carga", id: "CARGA_URB", desde: "B1_132" },
    { tipo: "generador", id: "GEN_HIDRO_1", desde: "B1_132" },
    { tipo: "generador", id: "GEN_HIDRO_2", desde: "B1_132" },
    { tipo: "interruptor", id: "BRK_TRANS_220", desde: "B1_220", hacia: "B2_220", estado: "abierto" },
    { tipo: "interruptor", id: "BRK_TRANS_500", desde: "B1_500", hacia: "B2_500", estado: "abierto" },
  ],
};

let updateTimeout: number | null = null;

function formatJSON(json: string): string {
  try {
    const parsed = JSON.parse(json);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return json;
  }
}

function updateSVG() {
  const jsonText = jsonEditor.value.trim();
  
  if (!jsonText) {
    svgViewer.innerHTML = `
      <div class="viewer-controls">
        <button id="zoomInBtn" title="Acercar">+</button>
        <button id="zoomOutBtn" title="Alejar">−</button>
        <button id="zoomFitBtn" title="Ajustar">⌂</button>
        <button id="fullscreenBtn" title="Pantalla completa">⛶</button>
      </div>
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
        <p>Ingresa una configuración JSON válida</p>
      </div>
    `;
    statusBadge.textContent = '⏳ Esperando...';
    statusBadge.className = 'error-badge';
    errorContainer.innerHTML = '';
    reattachZoomControls();
    return;
  }

  try {
    const config = JSON.parse(jsonText);
    validateConfig(config);
    
    const svg = generateUnifilar(config);
    svgViewer.innerHTML = `
      <div class="viewer-controls">
        <button id="zoomInBtn" title="Acercar">+</button>
        <button id="zoomOutBtn" title="Alejar">−</button>
        <button id="zoomFitBtn" title="Ajustar">⌂</button>
        <button id="fullscreenBtn" title="Pantalla completa">⛶</button>
      </div>
      ${svg}
    `;
    
    applyZoom();
    
    statusBadge.textContent = '✓ Válido';
    statusBadge.className = 'success-badge';
    errorContainer.innerHTML = '';
    reattachZoomControls();
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    statusBadge.textContent = '✗ Error';
    statusBadge.className = 'error-badge';
    
    errorContainer.innerHTML = `
      <div class="error-message">${escapeHtml(errorMessage)}</div>
    `;
    
    svgViewer.innerHTML = `
      <div class="viewer-controls">
        <button id="zoomInBtn" title="Acercar">+</button>
        <button id="zoomOutBtn" title="Alejar">−</button>
        <button id="zoomFitBtn" title="Ajustar">⌂</button>
        <button id="fullscreenBtn" title="Pantalla completa">⛶</button>
      </div>
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <p>Error en la configuración JSON</p>
        <p style="font-size: 0.9rem; margin-top: 0.5rem;">Revisa el mensaje de error arriba</p>
      </div>
    `;
    reattachZoomControls();
  }
}

function applyZoom() {
  const svg = svgViewer.querySelector('svg');
  if (svg) {
    svg.style.transform = `scale(${currentZoom})`;
    svg.style.transformOrigin = 'top left';
  }
}

function applyFullscreenZoom() {
  const svg = fullscreenViewer.querySelector('svg');
  if (svg) {
    svg.style.transform = `scale(${fsZoom})`;
    svg.style.transformOrigin = 'top left';
  }
}

function zoomIn() {
  currentZoom = Math.min(currentZoom * 1.2, 5);
  applyZoom();
}

function zoomOut() {
  currentZoom = Math.max(currentZoom / 1.2, 0.1);
  applyZoom();
}

function zoomFit() {
  const svg = svgViewer.querySelector('svg');
  if (!svg) return;
  
  const viewerRect = svgViewer.getBoundingClientRect();
  const svgWidth = parseFloat(svg.getAttribute('width') || '0');
  const svgHeight = parseFloat(svg.getAttribute('height') || '0');
  
  if (svgWidth === 0 || svgHeight === 0) {
    // Fallback: usar viewBox si está disponible
    const viewBox = svg.getAttribute('viewBox');
    if (viewBox) {
      const [, , vw, vh] = viewBox.split(/\s+|,/).map(Number);
      const scaleX = (viewerRect.width - 80) / vw;
      const scaleY = (viewerRect.height - 80) / vh;
      currentZoom = Math.min(scaleX, scaleY, 1);
    } else {
      currentZoom = 1;
    }
  } else {
    const scaleX = (viewerRect.width - 80) / svgWidth;
    const scaleY = (viewerRect.height - 80) / svgHeight;
    currentZoom = Math.min(scaleX, scaleY, 1);
  }
  applyZoom();
}

function fsZoomIn() {
  fsZoom = Math.min(fsZoom * 1.2, 5);
  applyFullscreenZoom();
}

function fsZoomOut() {
  fsZoom = Math.max(fsZoom / 1.2, 0.1);
  applyFullscreenZoom();
}

function fsZoomFit() {
  const svg = fullscreenViewer.querySelector('svg');
  if (!svg) return;
  
  const viewerRect = fullscreenViewer.getBoundingClientRect();
  const svgWidth = parseFloat(svg.getAttribute('width') || '0');
  const svgHeight = parseFloat(svg.getAttribute('height') || '0');
  
  if (svgWidth === 0 || svgHeight === 0) {
    // Fallback: usar viewBox si está disponible
    const viewBox = svg.getAttribute('viewBox');
    if (viewBox) {
      const [, , vw, vh] = viewBox.split(/\s+|,/).map(Number);
      const scaleX = (viewerRect.width - 80) / vw;
      const scaleY = (viewerRect.height - 80) / vh;
      fsZoom = Math.min(scaleX, scaleY, 1);
    } else {
      fsZoom = 1;
    }
  } else {
    const scaleX = (viewerRect.width - 80) / svgWidth;
    const scaleY = (viewerRect.height - 80) / svgHeight;
    fsZoom = Math.min(scaleX, scaleY, 1);
  }
  applyFullscreenZoom();
}

function openFullscreen() {
  const svg = svgViewer.querySelector('svg');
  if (!svg) {
    alert('No hay SVG para mostrar en pantalla completa');
    return;
  }
  
  const config = JSON.parse(jsonEditor.value);
  fullscreenTitle.textContent = config.titulo || 'Diagrama Unifilar';
  
  const svgClone = svg.cloneNode(true) as SVGElement;
  fullscreenViewer.innerHTML = `
    <div class="fullscreen-controls">
      <button id="fsZoomInBtn" title="Acercar">+</button>
      <button id="fsZoomOutBtn" title="Alejar">−</button>
      <button id="fsZoomFitBtn" title="Ajustar">⌂</button>
    </div>
  `;
  fullscreenViewer.appendChild(svgClone);
  
  fullscreenOverlay.classList.add('active');
  fsZoom = currentZoom;
  applyFullscreenZoom();
  
  // Reattach fullscreen controls
  document.getElementById('fsZoomInBtn')?.addEventListener('click', fsZoomIn);
  document.getElementById('fsZoomOutBtn')?.addEventListener('click', fsZoomOut);
  document.getElementById('fsZoomFitBtn')?.addEventListener('click', fsZoomFit);
}

function closeFullscreen() {
  fullscreenOverlay.classList.remove('active');
  fullscreenViewer.innerHTML = '';
}

function reattachZoomControls() {
  document.getElementById('zoomInBtn')?.addEventListener('click', zoomIn);
  document.getElementById('zoomOutBtn')?.addEventListener('click', zoomOut);
  document.getElementById('zoomFitBtn')?.addEventListener('click', zoomFit);
  document.getElementById('fullscreenBtn')?.addEventListener('click', openFullscreen);
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function debounceUpdate() {
  if (updateTimeout) {
    clearTimeout(updateTimeout);
  }
  updateTimeout = window.setTimeout(updateSVG, 300);
}

function handleFormat() {
  try {
    const formatted = formatJSON(jsonEditor.value);
    jsonEditor.value = formatted;
    updateSVG();
  } catch (error) {
    alert('No se puede formatear: JSON inválido');
  }
}

function handleReset() {
  if (confirm('¿Cargar el ejemplo simple? Se perderán los cambios actuales.')) {
    jsonEditor.value = JSON.stringify(defaultConfig, null, 2);
    updateSVG();
  }
}

function handleLoadNoa() {
  if (confirm('¿Cargar el ejemplo complejo del NOA? Se perderán los cambios actuales.')) {
    jsonEditor.value = JSON.stringify(noaConfig, null, 2);
    updateSVG();
  }
}

function handleDownload() {
  const svgElement = svgViewer.querySelector('svg');
  if (!svgElement) {
    alert('No hay SVG para descargar');
    return;
  }

  const svgData = new XMLSerializer().serializeToString(svgElement);
  const blob = new Blob([svgData], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'unifilar.svg';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// Inicializar
jsonEditor.value = JSON.stringify(defaultConfig, null, 2);
jsonEditor.addEventListener('input', debounceUpdate);
formatBtn.addEventListener('click', handleFormat);
resetBtn.addEventListener('click', handleReset);
loadNoaBtn.addEventListener('click', handleLoadNoa);
downloadBtn.addEventListener('click', handleDownload);
closeFullscreenBtn.addEventListener('click', closeFullscreen);

// Cerrar pantalla completa con ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && fullscreenOverlay.classList.contains('active')) {
    closeFullscreen();
  }
});

// Actualizar al cargar
updateSVG();

