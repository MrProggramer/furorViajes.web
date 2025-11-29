# 🔤 Estrategia Tipográfica - FUROR

## Fuentes Seleccionadas

### **Righteous** (Display - Títulos y Branding)
- **Uso**: Títulos principales (h1, h2, h3, h4, h5, h6), logo, CTAs destacados
- **Pesos**: peso único (display)
- **Por qué**: 
  - Forma geométrica con carácter travel-friendly
  - Se diferencia del resto de agencias estándar
  - Excelente impacto visual en tamaños grandes
  - Aporta personalidad joven y fresca a la marca

### **Poppins** (Sans - Texto de cuerpo)
- **Uso**: Párrafos, descripciones, navegación, formularios
- **Pesos**: 300, 400, 500, 600, 700, 800
- **Por qué**:
  - Curvas suaves y amigables, ideal para turismo
  - Legible en cualquier tamaño y dispositivo
  - Empata muy bien con Righteous sin competirle
  - Amplia gama de pesos para crear jerarquías claras

## Jerarquía Tipográfica

### Nivel 1: Branding
```css
font-family: 'Righteous'
letter-spacing: 0.02em
```
**Aplicado en:**
- Logo "FUROR" en navbar
- Título principal del Hero

### Nivel 2: Títulos de Sección
```css
font-family: 'Righteous'
letter-spacing: 0.02em
```
**Aplicado en:**
- H1, H2: Títulos de secciones principales
- H3: Subtítulos llamativos

### Nivel 3: Títulos Secundarios
```css
font-family: 'Poppins'
font-weight: 600-700 (semibold/bold)
```
**Aplicado en:**
- Títulos de tarjetas
- Nombres en testimonios
- Headers de formularios

### Nivel 4: Navegación y Botones
```css
font-family: 'Poppins'
font-weight: 500-600 (medium/semibold)
```
**Aplicado en:**
- Links de navegación
- Botones de acción
- Labels de formularios

### Nivel 5: Texto de Cuerpo
```css
font-family: 'Poppins'
font-weight: 400 (regular)
```
**Aplicado en:**
- Párrafos descriptivos
- Contenido de tarjetas
- Textos largos
- Inputs de formularios

### Nivel 6: Texto Auxiliar
```css
font-family: 'Poppins'
font-weight: 300-400 (light/regular)
```
**Aplicado en:**
- Metadatos
- Notas al pie
- Textos secundarios

## Distribución por Componentes

| Componente | Títulos | Cuerpo | Notas |
|------------|---------|--------|-------|
| **Navbar** | Righteous (Logo) | Poppins 500 (Links) | Logo con tracking-tight |
| **Hero** | Righteous | Poppins 400-500 | Título con alto impacto |
| **About** | Righteous | Poppins 400 | Narrativa cercana |
| **Destinations** | Poppins 600 | Poppins 400 | Tarjetas equilibradas |
| **PromoBanner** | Righteous | Poppins 500 | Vibe moderno y premium |
| **Services** | Poppins 600 | Poppins 400 | Limpio y legible |
| **Testimonials** | Poppins 600 | Poppins 400 | Nombres destacados |
| **Contact** | Poppins 600 | Poppins 400-500 | Formulario claro |
| **Footer** | Poppins 600 | Poppins 300-400 | Compacto |

## Principios de Uso

### ✅ Hacer
1. Usar Righteous únicamente para títulos y branding
2. Construir jerarquías claras con los pesos de Poppins
3. Mantener el tracking (espaciado) suave en Righteous
4. Contrastar tamaños para aportar dinamismo
5. Aprovechar la curva amigable de Poppins en textos largos

### ❌ Evitar
1. Usar Righteous en párrafos largos
2. Mezclar demasiados pesos de Poppins en una misma sección
3. Poppins ultra-bold en tamaños pequeños
4. Títulos todo mayúscula con Righteous (pierde legibilidad)
5. Cambiar a serif mezcladas que rompan la estética moderna

## Optimización de Rendimiento

### Carga Optimizada
```html
<!-- Preconnect para velocidad -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Display=swap para evitar FOIT (Flash of Invisible Text) -->
<link href="...&display=swap" rel="stylesheet">
```

### Pesos Cargados
- **Righteous**: 1 peso (display)
- **Poppins**: 300, 400, 500, 600, 700, 800 (6 pesos)
- **Total**: 7 variantes (balance ideal entre estilo y performance)

### Font Fallbacks
```css
font-family: 'Righteous', 'Poppins', system-ui, sans-serif;
font-family: 'Poppins', system-ui, sans-serif;
```
Sistema: Garantiza que siempre haya una fuente disponible

## Responsive Typography

### Desktop (>768px)
- Títulos hero: 5xl-7xl (Righteous)
- Títulos sección: 4xl-5xl (Righteous)
- Cuerpo: base-xl (Poppins)

### Mobile (<768px)
- Títulos hero: 4xl-5xl (Righteous)
- Títulos sección: 3xl-4xl (Righteous)
- Cuerpo: sm-base (Poppins)

## Accesibilidad

- ✅ Contraste mínimo WCAG AA cumplido
- ✅ Tamaños mínimos de 14px (Poppins)
- ✅ Line-height generoso para lectura cómoda
- ✅ Font smoothing optimizado (antialiased)
- ✅ Responsive y escalable

## Personalidad de Marca

### Righteous transmite:
- ✈️ Aire viajero y aventurero
- 🌞 Energía y optimismo
- 🎉 Cercanía y diversión controlada
- 🎯 Memorable e identificable

### Poppins transmite:
- 🤝 Hospitalidad y cercanía
- 📱 Modernidad digital
- 🧭 Claridad en la comunicación
- 🧳 Estilo cosmopolita

## Referencias de Inspiración

Las fuentes fueron seleccionadas observando:
- Agencias de viajes disruptivas y boutique
- Marcas lifestyle con estética retro-futura
- Tendencias tipográficas 2024-2025 en turismo
- Inspiración en cartelería playera y urbana argentina

---

**Resultado**: Una tipografía con **Righteous** para aportar carácter distintivo y espíritu viajero, combinada con **Poppins** para garantizar legibilidad y calidez en cada interacción. El resultado es una experiencia moderna, cercana y totalmente alineada con FUROR.

