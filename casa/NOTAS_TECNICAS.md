# 🔧 NOTAS TÉCNICAS - Casa Eluney

## Decisiones de Diseño

### 1. **Vite + React vs Next.js**

**Elegimos:** Vite + React

**Razón:**
- Vite es más ligero y rápido para este tipo de proyecto (landing page estática)
- SPA simple sin necesidad de SSR
- Deploy más simple en Vercel
- Build time más rápido
- Menor tamaño final

Next.js sería excesivo para una landing page sin backend.

### 2. **Tailwind CSS**

**Configuración:**
- `tailwind.config.js` personalizado con `Segoe UI` como font
- PostCSS integrado para procesar CSS
- Purge automático de estilos no usados en build
- Color `#25D366` agregado como `whatsapp`

### 3. **Imágenes de Google Drive**

**URL Format:** `https://lh3.googleusercontent.com/d/FILE_ID`

**Ventajas:**
- URLs directas desde Google Drive
- Sin servidor de hosting para imágenes
- Gratis e ilimitado
- Fácil actualizar: solo cambiar FILE_ID

**Para agregar nuevas:**
1. Sube imagen a Google Drive
2. Click derecho → Compartir → "Cualquiera puede acceder"
3. Abre imagen en nueva pestaña → URL está en `d/[FILE_ID]`

### 4. **Glass Morphism Effect**

```jsx
<div className="bg-white/90 backdrop-blur-md rounded-t-3xl shadow-2xl">
```

- `bg-white/90` → Fondo blanco con 90% opacidad
- `backdrop-blur-md` → Efecto desenfoque detrás
- `rounded-t-3xl` → Solo esquinas superiores redondeadas
- `-mt-8` → Margen negativo para superponerse al hero

### 5. **Carrusel de Imágenes**

**Implementación:**
- Estado `currentImageIndex` para track
- Botones anterior/siguiente
- Indicadores de página clicables
- Ciclado automático (mod división)

**Mejorables:**
```javascript
// TODO: Agregar auto-scroll cada 5 segundos
// useEffect(() => {
//   const interval = setInterval(() => {
//     setCurrentImageIndex(prev => (prev + 1) % images.length)
//   }, 5000)
//   return () => clearInterval(interval)
// }, [images.length])
```

---

## Configuración de Vercel

### `vercel.json`

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev"
}
```

**Explicación:**
- `buildCommand`: Cómo compilar para producción
- `outputDirectory`: Dónde están los archivos finales
- `devCommand`: Cómo correr en desarrollo

Vercel lo detecta automáticamente pero podemos personalizarlo aquí.

### Environment Variables

Aunque no las usamos en este proyecto, el `.env.example` está listo:

```bash
VITE_APP_TITLE=Casa Eluney
VITE_WHATSAPP_NUMBER=5492944581980
```

Para agregar variables de entorno:
1. Ir a Vercel → Project Settings → Environment Variables
2. Agregar variables
3. Vercel redeploya automáticamente

### Rewrite Rules (si fuera necesario)

Para SPA en Vercel, agregar a `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Esto no es necesario para este proyecto porque es totalmente estático.

---

## Estructura de Componentes

Actualmente todo está en un único `App.jsx`. Para un proyecto más grande, podríamos refactorizar:

```
src/
├── components/
│   ├── Hero.jsx
│   ├── MainCard.jsx
│   ├── Amenities.jsx
│   ├── Map.jsx
│   └── WhatsAppButton.jsx
├── App.jsx (componedor principal)
├── main.jsx
└── index.css
```

---

## Performance Optimizations

Agregadas:
- ✅ Tailwind CSS purge (solo estilos usados)
- ✅ Imágenes con `object-cover` (sin distorsión)
- ✅ CDN para Font Awesome (sin instalar)
- ✅ Google Maps iframe lazy loading

Posibles mejoras:
- [ ] Image lazy loading con Intersection Observer
- [ ] WebP formato para imágenes
- [ ] Cache busting con Vite
- [ ] Minify de HTML/CSS/JS (Vite lo hace por defecto)

---

## Mobile-First Design

Breakpoints Tailwind:
- `sm`: 640px
- `md`: 768px (usado en algunos elementos)
- `lg`: 1024px
- `xl`: 1280px

Estrategia:
1. Diseño base para móvil
2. Ajustes con `md:` para desktop
3. `max-w-md` en Card para evitar que se estire en desktop

---

## Estilos Globales

### Font Stack

```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

**Por qué:**
- Segoe UI: Modern, limpio, built-in en Windows
- Fallbacks: Tahoma, Geneva, Verdana
- Arial Sans: última opción

### Colores

```css
background-color: #f8fafc; /* Gris muy claro */
```

- No es blanco puro (evita fatiga visual)
- Contrasta bien con contenido
- Verifica accesibilidad

### Hero Height

```html
h-screen max-h-[40vh]
```

- Ocupa todo el viewport en móvil (h-screen)
- Limitado a 40vh en desktop (max-h-[40vh])
- Imagen con `object-cover` (no distorsiona)

---

## Google Maps Integration

**Iframe:**
```html
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  width="100%"
  height="300"
  style={{ border: 0, borderRadius: '12px' }}
/>
```

**URL de Maps:**
```
https://www.google.com/maps/search/?api=1&query=Tronador+2084+Bariloche
```

**Generar nueva incrustación:**
1. Google Maps → Compartir
2. Copiar iframe embed
3. Reemplazar `src` en `App.jsx`

---

## WhatsApp Integration

**Formato:** `https://wa.me/[NUMBER]`

- `5492944581980` → Argentina, provincia Río Negro
- El "55" antes del número es código país (Argentina = 54)
- Sin símbolos ni espacios

**Mensaje personalizado:** `https://wa.me/5492944581980?text=Quisiera%20consultar%20por%20Casa%20Eluney`

---

## Font Awesome Icons

**Usados en este proyecto:**
```
fas fa-wifi         → Wi-Fi
fas fa-fire         → Calefacción
fas fa-users        → Personas
fas fa-car          → Estacionamiento
fas fa-map-pin      → Ubicación
fab fa-whatsapp     → WhatsApp
fas fa-chevron-left/right → Navegación
fas fa-external-link-alt → Abrir en Maps
```

**Agregar más:** https://fontawesome.com/icons

---

## Deployments Alternativos

Si quieres probar otros servicios:

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Agregar en package.json:
"homepage": "https://username.github.io/casa-eluney"
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase deploy
```

**Recomendación:** Vercel es la mejor opción para Vite + React

---

## Git & GitHub

### Comandos básicos

```bash
# Primer commit
git init
git add .
git commit -m "Initial commit"

# Cambios posteriores
git add src/App.jsx  # Archivo específico
git add .           # Todos los cambios
git commit -m "Agregar nueva sección"
git push

# Ver historial
git log --oneline
```

### .gitignore

Configurado para ignorar:
- `node_modules/` (reinstalables con npm install)
- `dist/` (regenerables con npm run build)
- `.env` (variables sensibles)
- `.vscode/` (configuración local)

---

## Debugging

### En desarrollo
```bash
npm run dev
# Abre DevTools: F12 o Ctrl+Shift+I
# React DevTools extension: https://github.com/facebook/react-devtools
```

### Build issues
```bash
npm run build  # Ver errores de compilación
npm run preview  # Preview del build
```

### Vercel logs
1. Vercel Dashboard → Tu proyecto
2. Deployments → Click en el deploy
3. Logs → Ver errores en real-time

---

## Actualizaciones Futuras

### Agregar CMS
```bash
npm install contentful  # Para contenido dinámico
npm install strapi  # Alternativa self-hosted
```

### Agregar Analytics
```html
<!-- En index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Agregar Formulario de Contacto
```bash
npm install nodemailer  # Si agregar backend
# O usar servicio: https://formspree.io
```

---

**Versión:** 1.0.0
**Última actualización:** Mayo 30, 2026
**Stack:** React 18 + Vite 5 + Tailwind 3
**Deploy:** Vercel
