# 🚀 INSTRUCCIONES - Casa Eluney Landing Page

## Estado del Proyecto

✅ **PROYECTO LISTO PARA USAR**

El proyecto está completamente configurado y listo para instalar. Solo necesitas tener Node.js instalado en tu sistema.

---

## 📦 Paso 1: Instalar Node.js

Si aún no lo tienes instalado:

1. Descarga desde: **https://nodejs.org/** (recomendado: LTS)
2. Ejecuta el instalador
3. Instala con permisos de administrador
4. Verifica la instalación:
   ```bash
   node --version
   npm --version
   ```

---

## 🛠️ Paso 2: Instalar Dependencias

Abre PowerShell o CMD en la carpeta `c:\Users\exu\Desktop\casa` y ejecuta:

```bash
npm install
```

Esto instalará:
- React
- Vite
- Tailwind CSS
- PostCSS & Autoprefixer
- Font Awesome (vía CDN en el HTML)

---

## 💻 Paso 3: Ejecutar Localmente

```bash
npm run dev
```

**Resultado esperado:**
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

La página se abrirá automáticamente en tu navegador en `http://localhost:3000`

---

## 🏗️ Paso 4: Compilar para Producción

```bash
npm run build
```

Esto crea una carpeta `dist/` con los archivos optimizados para producción.

---

## 🌐 Paso 5: Deploy en Vercel

### Opción A: Usando GitHub (RECOMENDADO)

1. **Crear repo en GitHub:**
   - Ve a https://github.com/new
   - Crea un repositorio llamado `casa-eluney`
   - NO inicialices con README

2. **Conectar tu proyecto local:**
   ```bash
   git config --global user.email "tu@email.com"
   git config --global user.name "Tu Nombre"
   
   git init
   git add .
   git commit -m "Initial commit: Casa Eluney landing page"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/casa-eluney.git
   git push -u origin main
   ```

3. **Deployar con Vercel:**
   - Ve a https://vercel.com
   - Haz clic en "New Project"
   - Selecciona tu repositorio `casa-eluney`
   - Vercel detectará automáticamente la configuración
   - Haz clic en "Deploy"

### Opción B: Usando Vercel CLI

1. **Instala Vercel CLI globalmente:**
   ```bash
   npm install -g vercel
   ```

2. **Deploya:**
   ```bash
   vercel
   ```

3. **Sigue las instrucciones interactivas:**
   - Selecciona "Create a new Vercel account" o usa existente
   - Confirma los valores por defecto
   - El proyecto se desplegará automáticamente

**Tu sitio estará disponible en:** `https://casa-eluney.vercel.app` (o un dominio personalizado)

---

## 📋 Estructura del Proyecto

```
casa/
├── src/
│   ├── App.jsx          ← Componente principal con toda la lógica
│   ├── main.jsx         ← Punto de entrada de React
│   └── index.css        ← Estilos globales + Tailwind
├── index.html           ← HTML principal
├── vite.config.js       ← Configuración de Vite
├── tailwind.config.js   ← Configuración de Tailwind
├── postcss.config.js    ← Configuración de PostCSS
├── vercel.json          ← Configuración para Vercel
├── package.json         ← Dependencias y scripts
└── README.md            ← Documentación
```

---

## 🎨 Personalización

### Agregar más imágenes al carrusel

Edita `src/App.jsx` y modifica el array `images`:

```javascript
const images = [
  'https://lh3.googleusercontent.com/d/1XQIKMZozkgefq99IARa9pP539wBLllNR',
  'https://lh3.googleusercontent.com/d/ID_DE_SEGUNDA_IMAGEN',
  'https://lh3.googleusercontent.com/d/ID_DE_TERCERA_IMAGEN',
]
```

### Cambiar número de WhatsApp

En `src/App.jsx`, busca el botón de WhatsApp y cambia el número:

```javascript
href="https://wa.me/5492944581980"  // ← Cambia este número
```

### Cambiar dirección o información

Todo está en `src/App.jsx`, busca:
- `Casa Eluney` → Nombre
- `Tronador 2084, Bariloche` → Dirección
- `"Alojamiento en planta baja..."` → Descripción

---

## 🔍 Verificación de Funcionamiento

- [x] Hero con imagen
- [x] Carrusel navegable
- [x] Card con vidrio (glass effect)
- [x] Título y ubicación con ícono
- [x] Descripción
- [x] Grid de amenidades (4 items en 2 columnas)
- [x] Mapa de Google Maps embebido
- [x] Botón "Abrir en Google Maps"
- [x] Botón WhatsApp verde funcionando
- [x] Diseño responsive (mobile-first)
- [x] Animaciones suaves
- [x] Vercel.json configurado

---

## 🐛 Troubleshooting

**Problema:** `npm: command not found`
- **Solución:** Instala Node.js desde https://nodejs.org

**Problema:** Puerto 3000 ya está en uso
- **Solución:** Ejecuta `npm run dev -- --port 3001`

**Problema:** Las imágenes no cargan
- **Solución:** Verifica que las URLs de Google Drive sean correctas y públicas

**Problema:** El sitio en Vercel muestra 404
- **Solución:** Vercel está configurado correctamente con `vercel.json`. Espera 2-3 minutos para que el deploy finalice.

---

## 📱 URLs Importantes

- **Sitio Local:** `http://localhost:3000`
- **Vercel Deploy:** `https://casa-eluney.vercel.app`
- **GitHub Repo:** `https://github.com/TU_USUARIO/casa-eluney`
- **WhatsApp:** `https://wa.me/5492944581980`
- **Google Maps:** Tronador 2084, Bariloche

---

## ✅ Checklist Final

- [ ] Node.js instalado y verificado
- [ ] `npm install` ejecutado exitosamente
- [ ] `npm run dev` funciona y abre en localhost:3000
- [ ] La landing page se ve correctamente
- [ ] Los botones redirigen correctamente
- [ ] `npm run build` genera carpeta `dist/` sin errores
- [ ] GitHub repo creado (opcional pero recomendado)
- [ ] Vercel connect con el repositorio o CLI
- [ ] Deploy exitoso en Vercel
- [ ] Dominio funciona correctamente

---

## 💡 Próximos Pasos (Opcionales)

1. **Agregar más secciones:**
   - Galería de fotos adicionales
   - Testimonios de huéspedes
   - Tarifa de precios
   - Calendario de disponibilidad

2. **Mejorar SEO:**
   - Agregar sitemap.xml
   - Agregar robots.txt
   - Optimizar meta tags

3. **Analytics:**
   - Agregar Google Analytics
   - Rastrear conversiones de WhatsApp

4. **Dominio personalizado:**
   - Compra un dominio (.com.ar, .tur.ar, etc.)
   - Conecta a Vercel en Settings

---

¡**Casa Eluney está lista para desplegarse!** 🎉

Si tienes dudas, revisa el README.md o consulta la documentación oficial:
- Vite: https://vitejs.dev
- React: https://react.dev
- Tailwind: https://tailwindcss.com
- Vercel: https://vercel.com/docs
