# Manual de Estandarización de Diagramas Unifilares
## Normas IEC y Reglamentación CAMMESA/Transener

---

## 1. INTRODUCCIÓN

Este documento establece los estándares profesionales para la representación de diagramas unifilares de sistemas eléctricos de potencia, conforme a:

- **IEC 60617**: Símbolos gráficos para diagramas
- **IEC 61082**: Preparación y organización de documentos de diagramas eléctricos
- **IEC 81346**: Sistemas de designación industrial - Nomenclatura y designación de equipos
- **Normativa CAMMESA/Transener**: Estilo, colores por tensión y presentación de sistemas de transporte

### 1.1 Objetivo

Proporcionar especificaciones técnicas completas para la generación de diagramas unifilares que cumplan con estándares internacionales y normativas nacionales, garantizando:
- Consistencia visual y técnica
- Legibilidad y claridad
- Interoperabilidad entre sistemas
- Cumplimiento regulatorio

### 1.2 Alcance

Este manual aplica a:
- Diagramas unifilares de subestaciones
- Diagramas de sistemas de transmisión
- Diagramas regionales (NOA, NEA, Cuyo, Centro, Sur)
- Representación de interconexiones internacionales

---

## 2. ESTANDARIZACIÓN DE SÍMBOLOS (IEC 60617)

### 2.1 Principios Generales

Los símbolos deben cumplir con IEC 60617, que establece:
- Forma geométrica precisa
- Proporciones estándar
- Orientación consistente
- Relaciones espaciales definidas

### 2.2 Barras (Busbars)

**Referencia IEC 60617**: Símbolo 06-01-01

**Especificación**:
- **Forma**: Rectángulo horizontal sólido
- **Dimensiones**: 
  - Altura: 14 px (mínimo) a 20 px (máximo)
  - Longitud: Variable según número de conexiones, mínimo 200 px
- **Color**: Según nivel de tensión (ver sección 5)
- **Borde**: Stroke de 2 px, color más oscuro que el relleno
- **Orientación**: Siempre horizontal
- **Etiquetado**: 
  - Posición: 15 px arriba del centro de la barra
  - Formato: "Barra [Número] - [Tensión]"
  - Ejemplo: "Barra 1 - 500kV"

**Variantes**:
- **Barra simple**: Un rectángulo
- **Doble barra**: Dos rectángulos paralelos, separación vertical de 40 px
- **Barra seccionada**: Rectángulo con gap central de 20 px

### 2.3 Interruptores (Circuit Breakers)

**Referencia IEC 60617**: Símbolo 07-13-01

**Especificación**:
- **Forma base**: Cuadrado con borde de 2.5 px
- **Dimensiones**: 
  - Cuadrado: 28 x 28 px
  - Tamaño total con contactos: 50 x 50 px
- **Contactos**: Círculos de 4 px de radio en extremos
- **Líneas de conexión**: 3 px de grosor, negras
- **Estado cerrado**: Línea horizontal dentro del cuadrado, grosor 3 px
- **Estado abierto**: Dos líneas diagonales formando "X", grosor 3 px, color rojo (#FF0000)
- **Estado falla**: Igual que abierto, color naranja (#FF8800)
- **Relleno**: Ninguno (transparente)
- **Orientación**: Vertical (conexión arriba-abajo) o horizontal (izquierda-derecha)

**Nomenclatura**: Q1, Q2, Q3... o según estructura funcional (ver sección 4)

### 2.4 Seccionadores (Disconnectors)

**Referencia IEC 60617**: Símbolo 07-13-02

**Especificación**:
- **Forma base**: Línea con cuchilla móvil
- **Dimensiones**: 
  - Longitud total: 50 px
  - Longitud de cuchilla: 20 px
- **Contactos**: Círculos de 4 px de radio en extremos
- **Líneas de conexión**: 3 px de grosor, negras
- **Estado cerrado**: Cuchilla horizontal, línea continua, grosor 3 px, color negro
- **Estado abierto**: Cuchilla vertical (levantada), línea desde punto de conexión hacia arriba, grosor 3 px, color rojo (#FF0000)
- **Estado falla**: Igual que abierto, color naranja (#FF8800)
- **Orientación**: Vertical o horizontal según conexión

**Nomenclatura**: DS1, DS2, DS3... o según estructura funcional

**Variantes**:
- **Seccionador simple**: Una cuchilla
- **Seccionador de puesta a tierra**: Cuchilla con conexión a tierra (símbolo IEC 02-15-01)

### 2.5 Transformadores de Potencia

**Referencia IEC 60617**: Símbolo 04-01-01

**Especificación**:
- **Forma base**: Dos círculos adyacentes representando devanados
- **Dimensiones**: 
  - Radio de círculos: 18 px
  - Separación entre círculos: 10 px
  - Tamaño total: 60 x 60 px
- **Líneas de conexión**: 3 px de grosor, color según nivel de tensión
- **Contactos**: Círculos de 4 px de radio en extremos
- **Etiquetado**: 
  - Potencia: Debajo del símbolo, formato "2x15 MVA" o "3x30 MVA"
  - Nivel de tensión: Incluido en etiqueta, formato "500kV / 220kV"
- **Orientación**: Horizontal (devanados lado a lado)

**Nomenclatura**: T1, T2, T3... o según estructura funcional

**Variantes**:
- **Transformador monofásico**: Un círculo
- **Transformador trifásico**: Dos círculos (representación simplificada)
- **Transformador con toma variable**: Círculos con flecha indicando variación

### 2.6 Transformadores de Medida (TC/TP)

**Referencia IEC 60617**: Símbolo 04-01-08 (TC) y 04-01-09 (TP)

**Especificación**:
- **Transformador de Corriente (TC)**:
  - Símbolo: Círculo con línea vertical central
  - Dimensiones: Círculo de 12 px de radio
  - Color: Negro
- **Transformador de Potencial (TP)**:
  - Símbolo: Círculo con línea horizontal central
  - Dimensiones: Círculo de 12 px de radio
  - Color: Negro
- **Posición**: Cercano al elemento medido (interruptor, transformador)

**Nomenclatura**: TC1, TC2, TP1, TP2...

### 2.7 Generadores

**Referencia IEC 60617**: Símbolo 06-05-01

**Especificación**:
- **Forma base**: Círculo con letra "G" en el centro
- **Dimensiones**: 
  - Radio: 20 px
  - Tamaño total: 40 x 40 px
- **Línea de conexión**: 3 px de grosor, color según nivel de tensión
- **Etiquetado**: 
  - Potencia: Debajo del símbolo, formato "150 MW" o "350 MW"
  - Tipo: Prefijo según tecnología (TG, TV, FV, HIDRO)
- **Color**: Negro para el símbolo, relleno blanco

**Nomenclatura**: G1, G2, G3... o según estructura funcional

**Variantes**:
- **Turbina a Gas (TG)**: Círculo con "TG"
- **Turbina a Vapor (TV)**: Círculo con "TV"
- **Fotovoltaico (FV)**: Círculo con símbolo de sol pequeño
- **Hidroeléctrica (HIDRO)**: Círculo con "H"

### 2.8 Cargas

**Referencia IEC 60617**: Símbolo 06-08-01

**Especificación**:
- **Forma base**: Flecha apuntando hacia abajo o triángulo invertido
- **Dimensiones**: 
  - Base del triángulo: 20 px
  - Altura: 15 px
- **Línea de conexión**: 3 px de grosor, color según nivel de tensión
- **Etiquetado**: 
  - Potencia: Debajo del símbolo, formato "10 MW" o "8.5 MW"
  - Nombre del punto de carga: Opcional
- **Color**: Negro

**Nomenclatura**: L1, L2, L3... o nombre del punto de carga

### 2.9 Líneas de Transmisión

**Referencia IEC 60617**: Símbolo 03-01-01

**Especificación**:
- **Forma base**: Línea continua
- **Grosor**: Según nivel de tensión (ver sección 5)
- **Color**: Según nivel de tensión
- **Etiquetado**: 
  - Destino: Nombre de la subestación destino
  - Longitud: Formato "(136 km)" o "(259 km)"
  - Identificador: Formato "5L045" o "5A032" según SADI
- **Estilo**:
  - Línea continua: Línea en servicio
  - Línea punteada: Línea planificada o fuera de servicio
- **Orientación**: Horizontal, vertical o diagonal según topología

**Nomenclatura**: Según estructura SADI (ver sección 4.4)

### 2.10 Reactores y Bancos de Capacitores

**Referencia IEC 60617**: Símbolo 04-03-01 (reactor) y 04-03-02 (capacitor)

**Especificación**:
- **Reactor**:
  - Símbolo: Rectángulo con borde, altura 20 px, ancho 15 px
  - Color: Negro
- **Banco de Capacitores**:
  - Símbolo: Dos líneas paralelas horizontales, separación 8 px
  - Dimensiones: 20 x 15 px
  - Color: Negro
- **Etiquetado**: Potencia reactiva, formato "50 MVAr"

**Nomenclatura**: R1, R2... (reactores), C1, C2... (capacitores)

### 2.11 Celdas de Línea / Transformador / Acoplamiento

**Especificación**:
- **Celda de Línea**: 
  - Secuencia: Seccionador - Interruptor - Seccionador - Línea
  - Orden: De barra hacia línea
- **Celda de Transformador**:
  - Secuencia: Seccionador - Interruptor - Transformador - Interruptor - Seccionador
  - Orden: De barra primaria hacia barra secundaria
- **Celda de Acoplamiento**:
  - Secuencia: Seccionador - Interruptor - Seccionador
  - Orden: Entre dos barras del mismo nivel

**Nomenclatura**: L1, L2... (líneas), TR1, TR2... (transformadores), AC1, AC2... (acoplamientos)

### 2.12 Conexiones a Otras Estaciones

**Especificación**:
- **Forma**: Línea de transmisión terminada en etiqueta
- **Etiquetado**: 
  - Formato: "a [NOMBRE_ESTACION]"
  - Ejemplo: "a MALVINAS", "a V. DE MARÍA (Córdoba)"
- **Color**: Según nivel de tensión
- **Estilo**: Línea continua o punteada según estado

### 2.13 Relaciones entre Símbolos

**Principios**:
- Los símbolos deben alinearse verticalmente cuando están en serie
- Los símbolos deben alinearse horizontalmente cuando están en paralelo
- Las conexiones deben ser perpendiculares a las barras
- La distancia mínima entre símbolos: 30 px
- La distancia mínima entre barras: 80 px

---

## 3. ESTANDARIZACIÓN DEL LAYOUT (IEC 61082)

### 3.1 Principios de Organización

Según IEC 61082, los diagramas deben seguir:
- **Jerarquía visual clara**: Niveles de tensión de mayor a menor (arriba a abajo)
- **Flujo lógico**: De generación hacia carga
- **Agrupación funcional**: Elementos relacionados agrupados espacialmente
- **Legibilidad**: Distancias mínimas y consistencia visual

### 3.2 Organización Jerárquica

**Estructura vertical (de arriba hacia abajo)**:
1. **Nivel 1**: Barras de mayor tensión (500 kV, 345 kV)
2. **Nivel 2**: Transformadores de interconexión
3. **Nivel 3**: Barras de tensión media (220 kV, 132 kV)
4. **Nivel 4**: Transformadores de distribución
5. **Nivel 5**: Barras de tensión baja (66 kV, 33 kV, 13.2 kV)
6. **Nivel 6**: Cargas y generadores

**Separación entre niveles**: Mínimo 120 px

### 3.3 Organización Horizontal

**Principios**:
- Barras del mismo nivel alineadas horizontalmente
- Elementos conectados a una barra ordenados de izquierda a derecha
- Orden estándar de celdas (de izquierda a derecha):
  1. Celdas de línea
  2. Celdas de transformador
  3. Celdas de acoplamiento
  4. Celdas de reserva

**Separación horizontal mínima**: 50 px entre elementos

### 3.4 Representación de Barras Principales

**Especificación**:
- **Posición**: Horizontal, centrada en su nivel
- **Longitud**: Mínimo 200 px, extendida según número de conexiones
- **Etiquetado**: 
  - Posición: 15 px arriba del centro
  - Formato: Nombre de subestación en mayúsculas, tamaño de fuente 16-18 px
  - Ejemplo: "EL BRACHO", "LAVALLE", "SANTIAGO"
- **Doble barra**: 
  - Separación vertical: 40 px
  - Etiquetas: "Barra 1" y "Barra 2" o "B1" y "B2"

### 3.5 Representación de Niveles de Tensión

**Agrupación visual**:
- Cada nivel de tensión debe estar claramente separado
- Usar colores diferentes por nivel (ver sección 5)
- Etiquetar cada nivel con su tensión nominal
- Mostrar transformadores de interconexión entre niveles

**Orden de niveles (de mayor a menor)**:
1. 500 kV
2. 345 kV
3. 220 kV
4. 132 kV
5. 66 kV
6. 33 kV
7. 13.2 kV

### 3.6 Ordenamiento de Celdas

**Secuencia estándar (de izquierda a derecha)**:

1. **Celdas de Línea (L1, L2, L3...)**
   - Orden: Por importancia o por número de identificación
   - Agrupación: Por destino o región

2. **Celdas de Transformador (TR1, TR2, TR3...)**
   - Orden: Por número de transformador
   - Agrupación: Por nivel de tensión de salida

3. **Celdas de Acoplamiento (AC1, AC2...)**
   - Posición: Entre grupos de celdas o al final

4. **Celdas de Reserva**
   - Posición: Al final, claramente marcadas como "RESERVA"

### 3.7 Consistencia Visual

**Alineación**:
- **Horizontal**: Todos los elementos de un mismo tipo alineados
- **Vertical**: Elementos en serie perfectamente alineados
- **Barras**: Siempre horizontales y niveladas

**Tamaños**:
- Símbolos del mismo tipo deben tener el mismo tamaño
- Proporciones deben mantenerse constantes
- Escala general: 1:1 entre todos los símbolos

**Distancias mínimas**:
- Entre barras del mismo nivel: 80 px
- Entre barras de diferentes niveles: 120 px
- Entre elementos en serie: 30 px
- Entre elementos en paralelo: 50 px
- Entre grupos funcionales: 100 px

### 3.8 Reglas de Legibilidad

**Texto**:
- Tamaño mínimo: 10 px
- Tamaño recomendado para etiquetas: 11-13 px
- Tamaño para nombres de subestaciones: 16-18 px
- Fuente: Arial, sans-serif (o equivalente)
- Color: Negro (#000000) o gris oscuro (#333333)
- Contraste: Mínimo 4.5:1 según WCAG

**Espaciado**:
- Texto no debe superponerse con símbolos
- Distancia mínima entre texto y símbolo: 5 px
- Etiquetas deben estar centradas debajo o arriba del símbolo

**Líneas**:
- Grosor mínimo: 2 px
- Grosor estándar: 3 px
- Grosor para barras: Según nivel de tensión (ver sección 5)

---

## 4. NOMENCLATURA DE EQUIPOS (IEC 81346)

### 4.1 Principios de Designación

Según IEC 81346, la nomenclatura debe seguir tres estructuras:
- **Estructura de referencia funcional**: Qué hace el equipo
- **Estructura de ubicación**: Dónde está el equipo
- **Estructura de producto**: Qué tipo de equipo es

### 4.2 Estructura de Referencia Funcional

**Formato general**: `[Prefijo funcional][Número]`

**Prefijos estándar**:
- **Q**: Interruptores (Circuit Breakers)
  - Ejemplo: Q1, Q2, Q3...
- **DS**: Seccionadores (Disconnectors)
  - Ejemplo: DS1, DS2, DS3...
- **T**: Transformadores
  - Ejemplo: T1, T2, T3...
- **G**: Generadores
  - Ejemplo: G1, G2, G3...
- **L**: Cargas
  - Ejemplo: L1, L2, L3...
- **B**: Barras
  - Ejemplo: B1, B2, B3...
- **R**: Reactores
  - Ejemplo: R1, R2, R3...
- **C**: Capacitores
  - Ejemplo: C1, C2, C3...

### 4.3 Estructura de Ubicación

**Formato**: `[Código de subestación][Separador][Código de celda]`

**Ejemplos**:
- `BRACHO-L1`: Línea 1 de subestación El Bracho
- `LAVALLE-TR1`: Transformador 1 de subestación Lavalle
- `SANTIAGO-AC1`: Acoplamiento 1 de subestación Santiago

**Códigos de subestación** (abreviados):
- EL BRACHO → BRACHO
- LAVALLE → LAVALLE
- SANTIAGO → SANTIAGO
- TERMAS NORTE → TERMAS

### 4.4 Estructura SADI (Sistema Argentino de Interconexión)

**Formato para líneas**: `[Número de región][Tipo][Número secuencial]`

**Regiones**:
- **5**: NOA (Noroeste Argentino)
- **6**: NEA (Noreste Argentino)
- **7**: Cuyo
- **8**: Centro
- **9**: Sur

**Tipos de línea**:
- **L**: Línea de transmisión
- **A**: Autotransformador
- **T**: Transformador

**Ejemplos**:
- `5L045`: Línea 45 de región NOA
- `5A032`: Autotransformador 32 de región NOA
- `5T015`: Transformador 15 de región NOA

**Formato completo**: `[Región][Tipo][Número de 3 dígitos]`

### 4.5 Nomenclatura de Celdas

**Formato**: `[Tipo de celda][Número]`

**Tipos**:
- **L**: Celda de línea
  - Ejemplo: L1, L2, L3...
- **TR**: Celda de transformador
  - Ejemplo: TR1, TR2, TR3...
- **AC**: Celda de acoplamiento
  - Ejemplo: AC1, AC2...
- **RES**: Celda de reserva
  - Ejemplo: RES1, RES2...

**Nomenclatura completa de celda**:
- `[Subestación]-[Tipo][Número]`
- Ejemplo: `BRACHO-L1`, `LAVALLE-TR2`, `SANTIAGO-AC1`

### 4.6 Nomenclatura de Barras

**Formato**: `B[Número]_[Tensión]` o `Barra [Número] - [Tensión]`

**Ejemplos**:
- `B1_500`: Barra 1 de 500 kV
- `B2_220`: Barra 2 de 220 kV
- `Barra 1 - 500kV`: Formato descriptivo

**Para doble barra**:
- `B1_500` y `B2_500`: Barras 1 y 2 de 500 kV
- `Barra 1 - 500kV` y `Barra 2 - 500kV`: Formato descriptivo

### 4.7 Convenciones para Transporte de Alta Tensión

**Líneas de transmisión**:
- **Formato**: `[Origen]-[Destino]` o código SADI
- Ejemplo: `BRACHO-LAVALLE` o `5L045`

**Autotransformadores**:
- **Formato**: `AT[Origen]-[Destino]` o código SADI
- Ejemplo: `AT-BRACHO-LAVALLE` o `5A032`

**Interconexiones internacionales**:
- **Formato**: `[País]-[Subestación]`
- Ejemplo: `CHILE-ANTOFAGASTA`, `BOLIVIA-YACUIBA`

**Corredores troncales**:
- **Identificación**: Línea roja gruesa (ver sección 5)
- **Etiquetado**: Nombre del corredor, ejemplo: "Corredor NOA-CENTRO"

### 4.8 Tabla de Nomenclatura Completa

| Tipo de Equipo | Prefijo | Ejemplo | Formato Completo |
|----------------|---------|---------|------------------|
| Interruptor | Q | Q1 | BRACHO-Q1 |
| Seccionador | DS | DS1 | BRACHO-DS1 |
| Transformador | T | T1 | BRACHO-T1 |
| Generador | G | G1 | BRACHO-G1 |
| Carga | L | L1 | BRACHO-L1 |
| Barra | B | B1 | B1_500 |
| Reactor | R | R1 | BRACHO-R1 |
| Capacitor | C | C1 | BRACHO-C1 |
| Línea | 5L | 5L045 | 5L045 |
| Autotransformador | 5A | 5A032 | 5A032 |
| Celda de línea | L | L1 | BRACHO-L1 |
| Celda de transformador | TR | TR1 | BRACHO-TR1 |
| Celda de acoplamiento | AC | AC1 | BRACHO-AC1 |

---

## 5. COLORES Y ESTILO (CAMMESA/TRANSENER)

### 5.1 Colores por Nivel de Tensión

**Estándar CAMMESA/Transener**:

| Nivel de Tensión | Color | Código Hex | RGB |
|------------------|-------|------------|-----|
| 500 kV | Rojo | #FF0000 | (255, 0, 0) |
| 345 kV | Bordó / Rojo Oscuro | #800020 | (128, 0, 32) |
| 220 kV | Azul | #0066CC | (0, 102, 204) |
| 132 kV | Amarillo | #FFD700 | (255, 215, 0) |
| 66 kV | Naranja | #FF8C00 | (255, 140, 0) |
| 33 kV | Verde | #008000 | (0, 128, 0) |
| 13.2 kV | Celeste / Gris | #87CEEB / #808080 | (135, 206, 235) / (128, 128, 128) |

**Aplicación**:
- **Barras**: Relleno con color de tensión, borde 20% más oscuro
- **Líneas de transmisión**: Color de tensión, grosor según nivel
- **Conexiones**: Color de tensión del nivel correspondiente

### 5.2 Grosor de Líneas por Nivel de Tensión

| Nivel de Tensión | Grosor (px) | Descripción |
|------------------|------------|-------------|
| 500 kV | 6 | Muy grueso |
| 345 kV | 5 | Muy grueso |
| 220 kV | 4 | Grueso |
| 132 kV | 3 | Medio |
| 66 kV | 3 | Medio |
| 33 kV | 2.5 | Delgado |
| 13.2 kV | 2 | Delgado |

**Aplicación**:
- Líneas de transmisión: Grosor según nivel
- Conexiones a barras: Grosor estándar de 3 px
- Conexiones internas: Grosor de 2-3 px

### 5.3 Colores de Símbolos Especiales

**Interruptores y Seccionadores**:
- **Estado cerrado**: Negro (#000000)
- **Estado abierto**: Rojo (#FF0000)
- **Estado falla**: Naranja (#FF8800)
- **Relleno**: Transparente (ninguno)

**Transformadores**:
- **Símbolo**: Negro (#000000)
- **Conexiones**: Color según nivel de tensión
- **Relleno**: Transparente

**Generadores**:
- **Símbolo**: Negro (#000000)
- **Relleno**: Blanco (#FFFFFF)
- **Conexión**: Color según nivel de tensión

**Cargas**:
- **Símbolo**: Negro (#000000)
- **Conexión**: Color según nivel de tensión

**Corredores troncales**:
- **Color**: Rojo (#FF0000)
- **Grosor**: 8-10 px
- **Estilo**: Línea continua muy prominente

### 5.4 Convenciones de Impresión

**Formatos estándar**:
- **A3**: Para diagramas de subestaciones individuales
- **A1**: Para diagramas regionales o sistemas completos
- **A0**: Para diagramas nacionales o interconexiones

**Fondo**:
- **Color**: Blanco (#FFFFFF)
- **Sin rejilla**: No usar cuadrícula de fondo
- **Sin bordes decorativos**: Solo contenido técnico

**Resolución**:
- **Mínima**: 300 DPI para impresión
- **Recomendada**: 600 DPI para documentos técnicos
- **Digital**: 96-150 DPI para visualización en pantalla

**Escala**:
- Mantener proporciones 1:1
- No distorsionar símbolos
- Asegurar legibilidad a escala de impresión

### 5.5 Estilo de Texto

**Nombres de subestaciones**:
- **Tamaño**: 16-18 px
- **Peso**: Bold (700)
- **Color**: Negro (#000000)
- **Fuente**: Arial, sans-serif
- **Posición**: Arriba de la barra principal, centrado

**Tensiones**:
- **Tamaño**: 11-13 px
- **Peso**: Normal (400) o Medium (500)
- **Color**: Negro (#000000) o gris oscuro (#333333)
- **Formato**: "500kV", "220kV", "132kV"

**Distancias (longitudes de línea)**:
- **Tamaño**: 10-11 px
- **Peso**: Normal (400)
- **Color**: Gris (#666666)
- **Formato**: "(136 km)", "(259 km)"
- **Posición**: Cerca de la línea, paralela a ella

**Potencia (MVA, MW, MVAr)**:
- **Tamaño**: 10-11 px
- **Peso**: Medium (500)
- **Color**: Negro (#000000) o gris oscuro (#333333)
- **Formato**: "150 MW", "2x15 MVA", "50 MVAr"
- **Posición**: Debajo del símbolo, centrado

**Identificadores de equipos**:
- **Tamaño**: 11 px
- **Peso**: Medium (500)
- **Color**: Gris oscuro (#333333)
- **Formato**: "Q1", "DS1", "T1", "5L045"
- **Posición**: Debajo del símbolo, centrado

### 5.6 Paleta de Colores Completa

**Colores principales**:
- Rojo 500kV: #FF0000
- Bordó 345kV: #800020
- Azul 220kV: #0066CC
- Amarillo 132kV: #FFD700
- Naranja 66kV: #FF8C00
- Verde 33kV: #008000
- Celeste/Gris 13.2kV: #87CEEB / #808080

**Colores de estado**:
- Negro (cerrado): #000000
- Rojo (abierto): #FF0000
- Naranja (falla): #FF8800

**Colores de texto**:
- Negro principal: #000000
- Gris oscuro: #333333
- Gris medio: #666666
- Gris claro: #999999

**Colores de fondo**:
- Blanco: #FFFFFF

---

## 6. CONVENCIONES DE TRANSPORTE (CAMMESA)

### 6.1 Representación de Fronteras Internacionales

**Chile**:
- **Identificación**: Etiqueta "CHILE" o "CL"
- **Línea de conexión**: Estilo punteado o diferente
- **Subestaciones**: Prefijo "CL-" o nombre completo
- **Ejemplo**: "CL-ANTOFAGASTA", "CHILE-SALTA"

**Bolivia**:
- **Identificación**: Etiqueta "BOLIVIA" o "BO"
- **Línea de conexión**: Estilo punteado o diferente
- **Subestaciones**: Prefijo "BO-" o nombre completo
- **Ejemplo**: "BO-YACUIBA", "BOLIVIA-JUJUY"

**Paraguay**:
- **Identificación**: Etiqueta "PARAGUAY" o "PY"
- **Línea de conexión**: Estilo punteado o diferente
- **Subestaciones**: Prefijo "PY-" o nombre completo

**Brasil**:
- **Identificación**: Etiqueta "BRASIL" o "BR"
- **Línea de conexión**: Estilo punteado o diferente
- **Subestaciones**: Prefijo "BR-" o nombre completo

**Uruguay**:
- **Identificación**: Etiqueta "URUGUAY" o "UY"
- **Línea de conexión**: Estilo punteado o diferente
- **Subestaciones**: Prefijo "UY-" o nombre completo

### 6.2 Convenciones para Líneas Interconectadas

**Formato de etiquetado**:
- **Origen-Destino**: "BRACHO-LAVALLE"
- **Con país**: "BRACHO-CL-ANTOFAGASTA"
- **Con distancia**: "BRACHO-LAVALLE (136 km)"

**Estilo visual**:
- Línea continua: En servicio
- Línea punteada: Planificada o fuera de servicio
- Línea doble: Doble circuito

**Color**:
- Según nivel de tensión (ver sección 5.1)
- Líneas internacionales: Pueden usar color especial o mantener color de tensión

### 6.3 Indicaciones de Longitud

**Formato**:
- **Unidades**: Kilómetros (km)
- **Precisión**: Sin decimales para longitudes > 10 km, un decimal para longitudes < 10 km
- **Ejemplos**: "136 km", "259 km", "8.5 km"

**Posicionamiento**:
- Cerca de la línea, paralela a ella
- Preferiblemente en el centro de la línea
- Color: Gris (#666666)

**Estilo**:
- Entre paréntesis: "(136 km)"
- O sin paréntesis: "136 km"
- Tamaño de fuente: 10-11 px

### 6.4 Identificadores de Celda según SADI

**Estructura SADI completa**:
- **Formato**: `[Región][Tipo][Número de 3 dígitos]`
- **Región**: 5 (NOA), 6 (NEA), 7 (Cuyo), 8 (Centro), 9 (Sur)
- **Tipo**: L (línea), A (autotransformador), T (transformador)
- **Número**: 001-999

**Ejemplos**:
- `5L045`: Línea 45 de NOA
- `5A032`: Autotransformador 32 de NOA
- `5T015`: Transformador 15 de NOA
- `8L123`: Línea 123 de Centro

**Aplicación**:
- Usar en etiquetas de líneas principales
- Mostrar en diagramas regionales
- Incluir en documentación técnica

### 6.5 Representación de Corredores Troncales

**Identificación visual**:
- **Color**: Rojo (#FF0000)
- **Grosor**: 8-10 px (más grueso que líneas normales)
- **Estilo**: Línea continua muy prominente

**Etiquetado**:
- Nombre del corredor: "Corredor NOA-CENTRO"
- O identificador: "CORREDOR-5-8"

**Ejemplos de corredores**:
- **NOA-CENTRO**: El Bracho → Lavalle → Termas Norte → Recreo → Santiago
- **NOA-NEA**: Conexiones entre regiones
- **CUYO-CENTRO**: Conexiones sur-norte

**Posicionamiento**:
- Línea principal del diagrama
- Horizontal o vertical según topología
- Claramente visible sobre otras líneas

### 6.6 División por Regiones

**NOA (Noroeste Argentino)**:
- **Código**: 5
- **Subestaciones principales**: El Bracho, Lavalle, Santiago, Termas Norte, Recreo
- **Color característico**: Puede usar tono distintivo en diagramas regionales

**NEA (Noreste Argentino)**:
- **Código**: 6
- **Subestaciones principales**: (especificar según necesidad)
- **Color característico**: Puede usar tono distintivo

**Cuyo**:
- **Código**: 7
- **Subestaciones principales**: (especificar según necesidad)
- **Color característico**: Puede usar tono distintivo

**Centro**:
- **Código**: 8
- **Subestaciones principales**: (especificar según necesidad)
- **Color característico**: Puede usar tono distintivo

**Sur**:
- **Código**: 9
- **Subestaciones principales**: (especificar según necesidad)
- **Color característico**: Puede usar tono distintivo

**Representación en diagramas**:
- Etiquetar región en esquinas o encabezado
- Usar códigos SADI consistentes
- Agrupar visualmente subestaciones de la misma región

---

## 7. EJEMPLO DE DIAGRAMA ESTANDARIZADO

### 7.1 Descripción del Ejemplo

Basado en el unifilar NOA (Noroeste Argentino), un diagrama correctamente estandarizado debe incluir:

**Estructura**:
- Barras de 500 kV en la parte superior (rojas)
- Transformadores de interconexión 500/220 kV
- Barras de 220 kV en el medio (azules)
- Transformadores de interconexión 220/132 kV
- Barras de 132 kV en la parte inferior (amarillas)
- Cargas y generadores conectados a 132 kV

**Elementos**:
- Interruptores (Q) con estados claramente visibles
- Seccionadores (DS) en secuencia correcta
- Transformadores (T) con potencia y niveles de tensión
- Líneas de transmisión con destino y longitud
- Generadores con tipo y potencia
- Cargas con potencia

**Nomenclatura**:
- Identificadores SADI para líneas principales (5L045, 5A032, 5T015)
- Nomenclatura funcional para equipos (Q1, DS1, T1)
- Nombres de subestaciones en mayúsculas

**Colores**:
- Rojo para 500 kV
- Azul para 220 kV
- Amarillo para 132 kV
- Estados de interruptores/seccionadores según corresponda

### 7.2 Checklist de Validación

Un diagrama estandarizado debe cumplir:

**Símbolos**:
- [ ] Todos los símbolos cumplen con IEC 60617
- [ ] Proporciones correctas
- [ ] Orientación consistente
- [ ] Estados visibles (abierto/cerrado/falla)

**Layout**:
- [ ] Organización jerárquica clara (mayor a menor tensión)
- [ ] Distancias mínimas respetadas
- [ ] Alineación horizontal y vertical correcta
- [ ] Orden de celdas estándar (L, TR, AC, RES)

**Nomenclatura**:
- [ ] Identificadores según IEC 81346
- [ ] Códigos SADI para líneas principales
- [ ] Nombres de subestaciones claros
- [ ] Etiquetas completas y legibles

**Colores**:
- [ ] Colores correctos por nivel de tensión
- [ ] Grosor de líneas según tensión
- [ ] Estados de equipos con colores correctos
- [ ] Contraste adecuado para texto

**Información**:
- [ ] Tensiones indicadas
- [ ] Potencias indicadas (MW, MVA)
- [ ] Longitudes de líneas indicadas (km)
- [ ] Destinos de líneas indicados

---

## 8. ERRORES TÍPICOS A EVITAR

### 8.1 Errores en Símbolos

**❌ Incorrecto**:
- Símbolos no proporcionales
- Orientación inconsistente
- Estados no visibles
- Símbolos personalizados no estándar

**✅ Correcto**:
- Símbolos según IEC 60617
- Proporciones estándar
- Orientación consistente
- Estados claramente visibles

### 8.2 Errores en Layout

**❌ Incorrecto**:
- Niveles de tensión mezclados
- Distancias inconsistentes
- Alineación incorrecta
- Orden de celdas aleatorio

**✅ Correcto**:
- Jerarquía clara de tensiones
- Distancias mínimas respetadas
- Alineación perfecta
- Orden estándar de celdas

### 8.3 Errores en Nomenclatura

**❌ Incorrecto**:
- Identificadores inconsistentes
- Nombres no estándar
- Falta de códigos SADI
- Etiquetas incompletas

**✅ Correcto**:
- Nomenclatura según IEC 81346
- Códigos SADI para líneas
- Nombres estándar
- Etiquetas completas

### 8.4 Errores en Colores

**❌ Incorrecto**:
- Colores incorrectos por tensión
- Grosor de líneas inconsistente
- Estados sin color distintivo
- Contraste insuficiente

**✅ Correcto**:
- Colores según CAMMESA/Transener
- Grosor según nivel de tensión
- Estados con colores correctos
- Contraste adecuado

### 8.5 Errores en Información

**❌ Incorrecto**:
- Falta de tensiones
- Potencias no indicadas
- Longitudes ausentes
- Destinos no claros

**✅ Correcto**:
- Toda la información presente
- Formato estándar
- Legibilidad garantizada
- Información completa

### 8.6 Lista de Verificación de Errores Comunes

1. **Símbolos**:
   - [ ] ¿Todos los símbolos son estándar IEC 60617?
   - [ ] ¿Las proporciones son correctas?
   - [ ] ¿Los estados son visibles?

2. **Layout**:
   - [ ] ¿La jerarquía de tensiones es clara?
   - [ ] ¿Las distancias mínimas se respetan?
   - [ ] ¿La alineación es correcta?

3. **Nomenclatura**:
   - [ ] ¿Los identificadores son estándar?
   - [ ] ¿Los códigos SADI están presentes?
   - [ ] ¿Los nombres son claros?

4. **Colores**:
   - [ ] ¿Los colores son correctos por tensión?
   - [ ] ¿El grosor es adecuado?
   - [ ] ¿Los estados tienen color?

5. **Información**:
   - [ ] ¿Todas las tensiones están indicadas?
   - [ ] ¿Las potencias están presentes?
   - [ ] ¿Las longitudes están indicadas?

---

## 9. VALIDACIÓN DE CUMPLIMIENTO

### 9.1 Proceso de Validación

**Paso 1: Revisión de Símbolos**
- Verificar que todos los símbolos cumplan con IEC 60617
- Comprobar proporciones y orientación
- Validar estados visibles

**Paso 2: Revisión de Layout**
- Verificar jerarquía de tensiones
- Comprobar distancias mínimas
- Validar alineación

**Paso 3: Revisión de Nomenclatura**
- Verificar identificadores según IEC 81346
- Comprobar códigos SADI
- Validar nombres de subestaciones

**Paso 4: Revisión de Colores**
- Verificar colores por nivel de tensión
- Comprobar grosor de líneas
- Validar estados con colores

**Paso 5: Revisión de Información**
- Verificar que toda la información esté presente
- Comprobar formato estándar
- Validar legibilidad

### 9.2 Checklist de Validación Completa

**Símbolos (IEC 60617)**:
- [ ] Barras: Forma, dimensiones, color correctos
- [ ] Interruptores: Símbolo, estados, dimensiones correctos
- [ ] Seccionadores: Símbolo, estados, dimensiones correctos
- [ ] Transformadores: Símbolo, etiquetado correctos
- [ ] Generadores: Símbolo, etiquetado correctos
- [ ] Cargas: Símbolo, etiquetado correctos
- [ ] Líneas: Estilo, grosor, color correctos

**Layout (IEC 61082)**:
- [ ] Jerarquía de tensiones clara
- [ ] Distancias mínimas respetadas
- [ ] Alineación horizontal correcta
- [ ] Alineación vertical correcta
- [ ] Orden de celdas estándar
- [ ] Consistencia visual

**Nomenclatura (IEC 81346)**:
- [ ] Identificadores funcionales correctos
- [ ] Códigos SADI presentes
- [ ] Nombres de subestaciones claros
- [ ] Etiquetas completas

**Colores (CAMMESA/Transener)**:
- [ ] Colores por tensión correctos
- [ ] Grosor de líneas adecuado
- [ ] Estados con colores correctos
- [ ] Contraste adecuado

**Información**:
- [ ] Tensiones indicadas
- [ ] Potencias indicadas
- [ ] Longitudes indicadas
- [ ] Destinos indicados

### 9.3 Criterios de Aprobación

Un diagrama se considera **estandarizado** cuando:

1. **Cumple con todas las normas IEC**:
   - IEC 60617: Símbolos correctos
   - IEC 61082: Layout correcto
   - IEC 81346: Nomenclatura correcta

2. **Cumple con normativa CAMMESA/Transener**:
   - Colores correctos
   - Estilo correcto
   - Presentación correcta

3. **Es legible y claro**:
   - Información completa
   - Contraste adecuado
   - Organización lógica

4. **Es consistente**:
   - Mismo estilo en todo el diagrama
   - Mismas convenciones aplicadas
   - Sin excepciones arbitrarias

### 9.4 Documentación de Validación

Para cada diagrama validado, documentar:

- **Fecha de validación**
- **Validador**: Nombre del especialista
- **Cumplimiento**: Checklist completado
- **Observaciones**: Notas o correcciones aplicadas
- **Versión**: Versión del diagrama validado

---

## 10. REFERENCIAS Y NORMATIVAS

### 10.1 Normas IEC

- **IEC 60617**: Graphical symbols for diagrams
  - Parte 1: General information, general index
  - Parte 2: Symbol elements, qualifying symbols and other symbols having general application
  - Parte 3: Conductors and connecting devices
  - Parte 4: Passive components
  - Parte 5: Semiconductors and electron tubes
  - Parte 6: Production and conversion of electrical energy
  - Parte 7: Switchgear, controlgear and protective devices
  - Parte 8: Measuring instruments, lamps and signalling devices
  - Parte 9: Telecommunications: Switching and peripheral equipment
  - Parte 10: Telecommunications: Transmission
  - Parte 11: Architectural and topographical installation plans and diagrams
  - Parte 12: Binary logic elements
  - Parte 13: Analogue elements

- **IEC 61082**: Preparation of documents used in electrotechnology
  - Parte 1: Rules
  - Parte 2: Function-oriented diagrams
  - Parte 3: Connection diagrams, tables and lists
  - Parte 4: Location and installation documents

- **IEC 81346**: Industrial systems, installations and equipment and industrial products - Structuring principles and reference designations
  - Parte 1: Basic rules
  - Parte 2: Classification of objects and codes for classes
  - Parte 3: Application guidelines

### 10.2 Normativas Nacionales

- **CAMMESA**: Códigos y estándares de representación de sistemas eléctricos
- **Transener**: Manual de diseño y representación de diagramas unifilares
- **SADI**: Sistema Argentino de Interconexión - Códigos y nomenclatura

### 10.3 Documentación de Referencia

- Manuales de operación de subestaciones
- Diagramas unifilares de referencia (NOA, NEA, etc.)
- Especificaciones técnicas de equipos
- Planos de ingeniería aprobados

---

## 11. GLOSARIO

**Barra (Busbar)**: Conductor rígido que interconecta múltiples circuitos en una subestación.

**Celda**: Conjunto de equipos (interruptores, seccionadores) que conectan un elemento (línea, transformador) a una barra.

**Interruptor (Circuit Breaker)**: Dispositivo capaz de interrumpir corrientes de cortocircuito.

**Seccionador (Disconnector)**: Dispositivo que abre o cierra un circuito sin capacidad de interrumpir corriente.

**Transformador**: Dispositivo que transfiere energía eléctrica entre circuitos de diferentes niveles de tensión.

**Unifilar**: Representación simplificada de un sistema eléctrico usando una sola línea por fase.

**SADI**: Sistema Argentino de Interconexión - Sistema de códigos para identificar equipos del sistema de transmisión.

**CAMMESA**: Compañía Administradora del Mercado Mayorista Eléctrico S.A.

**Transener**: Transportadora de Energía Eléctrica en Alta Tensión S.A.

**NOA**: Noroeste Argentino - Región del sistema eléctrico argentino.

**NEA**: Noreste Argentino - Región del sistema eléctrico argentino.

---

## 12. APÉNDICES

### Apéndice A: Tabla de Símbolos IEC 60617

| Componente | Referencia IEC | Símbolo Base | Variantes |
|------------|----------------|--------------|-----------|
| Barra | 06-01-01 | Rectángulo horizontal | Simple, doble, seccionada |
| Interruptor | 07-13-01 | Cuadrado con contactos | Abierto, cerrado, falla |
| Seccionador | 07-13-02 | Línea con cuchilla | Abierto, cerrado, con tierra |
| Transformador | 04-01-01 | Dos círculos | Monofásico, trifásico, con toma |
| Generador | 06-05-01 | Círculo con G | TG, TV, FV, HIDRO |
| Carga | 06-08-01 | Flecha/triángulo | Simple, múltiple |
| Línea | 03-01-01 | Línea continua | Continua, punteada, doble |
| Reactor | 04-03-01 | Rectángulo | Simple, múltiple |
| Capacitor | 04-03-02 | Líneas paralelas | Simple, banco |
| TC | 04-01-08 | Círculo con línea vertical | Simple |
| TP | 04-01-09 | Círculo con línea horizontal | Simple |

### Apéndice B: Especificaciones Técnicas de Colores

**Colores Pantone equivalentes** (para impresión profesional):

| Nivel de Tensión | Pantone | CMYK | RGB |
|------------------|---------|------|-----|
| 500 kV | Pantone 032 C | 0, 100, 100, 0 | (255, 0, 0) |
| 345 kV | Pantone 7427 C | 0, 100, 50, 50 | (128, 0, 32) |
| 220 kV | Pantone 286 C | 100, 60, 0, 0 | (0, 102, 204) |
| 132 kV | Pantone 109 C | 0, 15, 100, 0 | (255, 215, 0) |
| 66 kV | Pantone 158 C | 0, 45, 100, 0 | (255, 140, 0) |
| 33 kV | Pantone 348 C | 100, 0, 100, 50 | (0, 128, 0) |
| 13.2 kV | Pantone 2905 C | 45, 0, 10, 0 | (135, 206, 235) |

### Apéndice C: Plantilla de Validación

```
DIAGRAMA UNIFILAR - VALIDACIÓN DE ESTANDARIZACIÓN

Fecha: _______________
Validador: _______________
Versión del diagrama: _______________

SÍMBOLOS (IEC 60617):
[ ] Barras correctas
[ ] Interruptores correctos
[ ] Seccionadores correctos
[ ] Transformadores correctos
[ ] Generadores correctos
[ ] Cargas correctas
[ ] Líneas correctas

LAYOUT (IEC 61082):
[ ] Jerarquía de tensiones clara
[ ] Distancias mínimas respetadas
[ ] Alineación correcta
[ ] Orden de celdas estándar

NOMENCLATURA (IEC 81346):
[ ] Identificadores funcionales
[ ] Códigos SADI
[ ] Nombres de subestaciones

COLORES (CAMMESA/TRANSENER):
[ ] Colores por tensión
[ ] Grosor de líneas
[ ] Estados con colores

INFORMACIÓN:
[ ] Tensiones indicadas
[ ] Potencias indicadas
[ ] Longitudes indicadas
[ ] Destinos indicados

OBSERVACIONES:
_______________________________________
_______________________________________
_______________________________________

APROBADO: [ ] SÍ  [ ] NO
```

---

**FIN DEL DOCUMENTO**

Este manual de estandarización debe ser consultado para la generación de todos los diagramas unifilares del sistema, garantizando consistencia, cumplimiento normativo y legibilidad profesional.

