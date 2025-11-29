# Furor - Landing Page de Agencia de Viajes

Landing page profesional para Furor, empresa de viajes construida con React, TypeScript, Vite, Tailwind CSS, Animate.css y React Icons.

## Comandos disponibles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## Stack Tecnológico

- **React 18** - Biblioteca UI moderna
- **TypeScript** - Tipado estático para mayor seguridad
- **Vite** - Build tool ultrarrápido y dev server
- **Tailwind CSS** - Framework de estilos utility-first
- **Animate.css** - Animaciones CSS profesionales
- **React Icons** - Iconos profesionales (FontAwesome, HeroIcons, etc.)
- **Unsplash** - Imágenes de alta calidad
- **PostCSS & Autoprefixer** - Procesamiento de CSS optimizado

## Características

### Secciones de la Landing Page

1. **Hero** - Sección principal impactante con llamadas a la acción
2. **About** - Información sobre la empresa y estadísticas
3. **Destinations** - Galería de destinos populares con precios
4. **Services** - Servicios ofrecidos con iconos ilustrativos
5. **Testimonials** - Opiniones de clientes satisfechos
6. **Contact** - Formulario de contacto e información
7. **Footer** - Enlaces, redes sociales y newsletter

### Animaciones con Animate.css

- **Hero**: Animaciones secuenciales (fadeInDown, fadeInUp)
- **About**: Entrada desde los lados (fadeInLeft, fadeInRight)
- **Destinations**: Cards con fadeInUp escalonado
- **Services**: Efecto zoom con delay progresivo
- **Testimonials**: Fade in up con timing personalizado
- **Contact**: Animaciones direccionales para formulario e info
- **Intersection Observer**: Animaciones activadas al hacer scroll

### Iconos con React Icons

- **Navbar**: Logo con avión, menú hamburguesa
- **Hero**: Iconos de cohete y brújula en botones
- **About**: Iconos de calendario, usuarios, globo, medalla
- **Destinations**: Iconos de ubicación, estrellas, flechas
- **Services**: Iconos específicos para cada servicio (ruta, hotel, avión, escudo, usuarios, auriculares)
- **Testimonials**: Iconos de comillas y estrellas
- **Contact**: Iconos de ubicación, teléfono, email, reloj
- **Footer**: Iconos de redes sociales (Facebook, Twitter, Instagram, YouTube)

### Imágenes Reales con Unsplash

- **Hero**: Imagen de fondo de viajes de alta resolución
- **About**: Imagen inspiracional de aventura
- **Destinations**: Imágenes específicas para cada destino (París, Tokio, Santorini, Maldivas, Nueva York, Barcelona)
- Todas las imágenes son optimizadas y de alta calidad

### Características Técnicas

- **Diseño Responsive** - Perfectamente adaptado a móvil, tablet y desktop
- **Animaciones Fluidas** - Integración de Animate.css con Intersection Observer
- **Navegación Suave** - Scroll smooth entre secciones
- **Accesibilidad** - Estructura semántica y navegación por teclado
- **Alto Rendimiento** - Optimizado con Vite y lazy loading
- **UI Moderna** - Gradientes, sombras, hover effects y transiciones
- **Iconografía Profesional** - React Icons con miles de iconos disponibles

## Estructura del Proyecto

```
furor/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx        # Navegación fija responsive
│   │   ├── Hero.tsx          # Sección principal
│   │   ├── About.tsx         # Sobre la empresa
│   │   ├── Destinations.tsx  # Destinos populares
│   │   ├── Services.tsx      # Servicios ofrecidos
│   │   ├── Testimonials.tsx  # Opiniones de clientes
│   │   ├── Contact.tsx       # Formulario de contacto
│   │   └── Footer.tsx        # Pie de página
│   ├── hooks/
│   │   └── useInView.ts      # Hook para Intersection Observer
│   ├── App.tsx               # Componente principal
│   ├── main.tsx              # Punto de entrada
│   └── index.css             # Estilos globales + Tailwind
├── index.html                # HTML base
├── package.json              # Dependencias
├── vite.config.ts            # Configuración de Vite
├── tsconfig.json             # Configuración de TypeScript
├── tailwind.config.js        # Configuración de Tailwind
└── postcss.config.js         # Configuración de PostCSS
```

## Personalización

### Colores

Los colores principales se pueden modificar en `tailwind.config.js` o directamente en los componentes usando las clases de Tailwind.

### Animaciones

Las animaciones de Animate.css se pueden personalizar modificando las clases en cada componente:
- `animate__fadeInUp`
- `animate__fadeInDown`
- `animate__fadeInLeft`
- `animate__fadeInRight`
- `animate__zoomIn`

### Timing

El hook `useInView` permite ajustar el threshold (0-1) para controlar cuándo se activan las animaciones al hacer scroll.

### Iconos

React Icons ofrece miles de iconos de diferentes librerías:
- FontAwesome (Fa)
- HeroIcons (Hi)
- Material Design (Md)
- Bootstrap Icons (Bs)
- Y muchas más

Ejemplo de uso:
```tsx
import { FaPlane, FaHotel } from 'react-icons/fa'
<FaPlane className="text-2xl text-blue-600" />
```

### Imágenes

Las imágenes de Unsplash se pueden reemplazar fácilmente. Formato de URL:
```
https://images.unsplash.com/photo-[ID]?w=[width]&q=[quality]
```

## Deploy

```bash
# Compilar para producción
npm run build

# La carpeta dist/ contiene los archivos estáticos listos para deploy
```

Compatible con:
- Vercel
- Netlify
- GitHub Pages
- Cualquier servicio de hosting estático

