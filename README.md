# Generador Automático de Unifilares

Generador automático de diagramas unifilares eléctricos desde configuración JSON. Renderiza diagramas completos en SVG sin necesidad de edición manual.

## 🎯 Características

- ✅ Generación automática de diagramas unifilares desde JSON
- ✅ Layout automático inteligente
- ✅ Símbolos estándar: barras, interruptores, seccionadores, transformadores, líneas, cargas, generadores
- ✅ Estados SCADA: abierto, cerrado, falla
- ✅ Validación de configuración con Zod
- ✅ Exportación a SVG

## 📦 Instalación

```bash
npm install
```

## 🚀 Uso

### Básico

```typescript
import { generateUnifilar } from "./src/generator";

const config = {
  titulo: "Diagrama Unifilar",
  subestacion: "Ezeiza",
  nivelTension: "500kV",
  barras: [
    { id: "B1", etiqueta: "Barra 1" },
    { id: "B2", etiqueta: "Barra 2" },
  ],
  elementos: [
    { tipo: "interruptor", id: "BRK1", desde: "B1", hacia: "LINE1", estado: "cerrado" },
    { tipo: "transformador", id: "TR1", desde: "B1", hacia: "B2", nivelHacia: "132kV" },
    { tipo: "linea", id: "LINE1", desde: "B1", hacia: "ET Zárate" },
  ],
};

const svg = generateUnifilar(config);
// svg es un string con el SVG completo
```

### Ejecutar ejemplos

```bash
npm run example
```

Los SVG se generan en `examples/output/`.

## 📋 Formato de Configuración

### Tipos de Elementos

- **interruptor**: Interruptor (puede tener `estado: "abierto" | "cerrado" | "falla"`)
- **seccionador**: Seccionador (puede tener `estado: "abierto" | "cerrado" | "falla"`)
- **transformador**: Transformador (puede tener `nivelHacia` para indicar nivel de tensión de salida)
- **linea**: Línea de transmisión
- **carga**: Carga
- **generador**: Generador

### Ejemplo Completo

```json
{
  "titulo": "Diagrama Unifilar",
  "subestacion": "Ezeiza",
  "nivelTension": "500kV",
  "barras": [
    { "id": "B1", "etiqueta": "Barra 1" },
    { "id": "B2", "etiqueta": "Barra 2" }
  ],
  "elementos": [
    { "tipo": "interruptor", "id": "BRK1", "desde": "B1", "hacia": "LINE1", "estado": "cerrado" },
    { "tipo": "seccionador", "id": "DS1", "desde": "B1", "hacia": "TR1", "estado": "cerrado" },
    { "tipo": "transformador", "id": "TR1", "desde": "B1", "hacia": "B2", "nivelHacia": "132kV" },
    { "tipo": "linea", "id": "LINE1", "desde": "B1", "hacia": "ET Zárate" },
    { "tipo": "carga", "id": "LOAD1", "desde": "B2" },
    { "tipo": "generador", "id": "GEN1", "desde": "B2" }
  ]
}
```

## 🏗️ Estructura del Proyecto

```
src/
  ├── types.ts           # Tipos TypeScript
  ├── parser/
  │   └── schema.ts      # Validación con Zod
  ├── layout/
  │   └── engine.ts      # Motor de layout automático
  ├── symbols/
  │   ├── bus.ts
  │   ├── breaker.ts
  │   ├── disconnector.ts
  │   ├── transformer.ts
  │   ├── line.ts
  │   ├── load.ts
  │   ├── generator.ts
  │   └── index.ts
  ├── generator.ts       # Generador principal
  └── index.ts           # Exportaciones públicas

examples/
  ├── example1.ts        # Ejemplo básico
  ├── example2.ts        # Ejemplo complejo
  └── output/            # SVG generados
```

## 🔧 Desarrollo

```bash
# Compilar la librería TypeScript
npm run build:lib

# Iniciar servidor de desarrollo web (UI)
npm run dev

# Compilar la aplicación web para producción
npm run build:web

# Previsualizar build de producción
npm run preview
```

### 🖥️ UI Web

La aplicación incluye una interfaz web interactiva donde puedes:

- ✏️ Editar la configuración JSON en tiempo real
- 👁️ Ver el SVG generado automáticamente
- ✅ Validación automática con mensajes de error
- 📥 Descargar el SVG generado
- 🎨 Formatear el JSON automáticamente

Para iniciar la UI:

```bash
npm run dev
```

Luego abre tu navegador en `http://localhost:3000`

## 📝 Notas

- El layout es automático: las barras se posicionan horizontalmente y los elementos verticalmente debajo de cada barra.
- El espaciado se calcula automáticamente según la cantidad de elementos.
- Los estados SCADA (open/closed/fault) se reflejan visualmente en interruptores y seccionadores.

## 🎨 Personalización

Los símbolos SVG se pueden personalizar editando los archivos en `src/symbols/`. El motor de layout se puede ajustar en `src/layout/engine.ts` modificando las constantes de espaciado.

