# Portfolio React — Miguel Ángel Solís

Portafolio profesional moderno construido con **React + Vite**. Diseño dark theme con gradientes azul/cian y animaciones suaves.

## Features

- 🎨 Diseño dark theme moderno
- ⚡ Build ultra-rápido con Vite
- 📱 Totalmente responsivo (mobile-first)
- 🎭 Animaciones scroll con IntersectionObserver
- 🧭 Navegación sticky con menú mobile
- 🎯 Secciones: Nav, Hero, Sobre mí, Skills, Experiencia, Proyectos, Educación, Certificaciones, Contacto

## Desarrollo local

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Abre http://localhost:5173
```

## Build para producción

```bash
# Compilar para producción
npm run build

# Previsualizar build local
npm run preview
```

## Estructura del proyecto

```
react-version/
├── src/
│   ├── App.jsx           # Componente principal con todas las secciones
│   ├── App.css           # Estilos completos
│   ├── index.css         # Reset y variables CSS
│   ├── main.jsx          # Punto de entrada
│   └── assets/           # Recursos (logos, etc.)
├── index.html            # HTML raíz
├── vite.config.js        # Configuración Vite
└── package.json
```

## Deploy en Vercel

1. **Sube el repositorio a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-repo.git
   git push -u origin main
   ```

2. **Importa el proyecto en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Selecciona "New Project"
   - Importa tu repositorio

3. **Configuración de Vercel:**
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **¡Deploy automático!** 🎉

## Configuración

### Cambiar contenido
Edita `src/App.jsx` para modificar:
- Información personal
- Links de redes sociales
- Experiencia laboral
- Proyectos
- Educación y certificaciones

### Personalizar tema
En `src/index.css`, modifica las variables CSS:
```css
:root {
  --bg: #0a0e1a;
  --blue: #3b82f6;
  --cyan: #06b6d4;
  --purple: #8b5cf6;
  /* ... más variables */
}
```

## Tecnologías

- **React 18** — UI library
- **Vite** — Build tool ultra-rápido
- **CSS 3** — Gradientes, flexbox, grid, animations
- **IntersectionObserver** — Animaciones de scroll
- **Responsive Design** — Mobile-first approach

## Performance

- ⚡ **Core Web Vitals optimizados**
- 🎯 **Lighthouse Score: 90+**
- 📦 **Bundle size minificado < 200KB**
- 🚀 **Cargas en < 1 segundo**

## Soporte

Para reportar bugs o sugerencias, abre un issue en el repositorio.

---

**© 2024 Miguel Ángel Solís** — Crafted with React + Vite
# PORTFOLIO-REACT
# PORTFOLIO-REACT
