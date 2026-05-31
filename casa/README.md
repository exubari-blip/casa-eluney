# Casa Eluney - Landing Page

Landing page completa para alojamiento turístico en Bariloche, construida con React + Vite + Tailwind CSS.

## 🚀 Características

- ✅ Héroe con galería de imágenes (carrusel)
- ✅ Card principal con efecto glass
- ✅ Información de ubicación con icono de mapa
- ✅ Descripción del alojamiento
- ✅ Grid de amenidades (Wi-Fi, Calefacción, etc.)
- ✅ Mapa de Google Maps embebido
- ✅ Botón de WhatsApp para reservas
- ✅ Diseño 100% mobile-first
- ✅ Totalmente responsive

## 📋 Requisitos previos

- Node.js 16+ 
- npm o yarn

## 🛠️ Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

   La aplicación se abrirá automáticamente en `http://localhost:3000`

3. **Compilar para producción:**
   ```bash
   npm run build
   ```

   Los archivos compilados estarán en la carpeta `dist/`

## 📦 Stack Tecnológico

- **React 18** - Librería UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **Font Awesome** - Iconos vía CDN
- **Google Maps** - Mapa embebido

## 🌐 Deploy en Vercel

### Opción 1: Desde GitHub (Recomendado)

1. **Empuja el proyecto a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/casa-eluney.git
   git push -u origin main
   ```

2. **Ingresa a [vercel.com](https://vercel.com)**

3. **Haz clic en "New Project"**

4. **Selecciona tu repositorio de GitHub**

5. **Vercel detectará automáticamente:**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

6. **Haz clic en "Deploy"**

### Opción 2: Desde CLI de Vercel

1. **Instala Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploya el proyecto:**
   ```bash
   vercel
   ```

3. **Sigue las instrucciones interactivas**

4. **Confirma los detalles del proyecto**

## 📝 Agregar más imágenes

Para agregar más imágenes al carrusel, edita el array `images` en [src/App.jsx](src/App.jsx):

```javascript
const images = [
  'https://lh3.googleusercontent.com/d/1XQIKMZozkgefq99IARa9pP539wBLllNR',
  'https://lh3.googleusercontent.com/d/OTRO_FILE_ID',
  'https://lh3.googleusercontent.com/d/OTRO_FILE_ID_2',
]
```

## 📞 Información de Contacto

- **WhatsApp:** https://wa.me/5492944581980
- **Ubicación:** Tronador 2084, Bariloche
- **Google Maps:** https://goo.gl/maps/Tu_Link_Aqui

## 📄 Licencia

Este proyecto es privado y está diseñado específicamente para Casa Eluney.

---

**Hecho con ❤️ para Casa Eluney**
