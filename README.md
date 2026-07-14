# Modulo8-Cloud-Basico2 — Despliegue automático en GitHub Pages

Práctica del módulo Cloud: desplegar la app Rick and Morty en GitHub Pages con GitHub Actions.

**Repositorio:** https://github.com/jonanoguerales/Modulo8-Cloud-Basico2  
**URL desplegada:** https://jonanoguerales.github.io/Modulo8-Cloud-Basico2/

---

## Objetivo

Automatizar el build y el despliegue para que, cada vez que hago push o merge a la rama `master`, se genere la app y se publique en GitHub Pages sin tener que subir archivos a mano.

---

## Preparación del proyecto

Antes de configurar el despliegue automático, adapté el proyecto para que funcione en GitHub Pages:

- **`base: './'` en `vite.config.ts`** — GitHub Pages sirve la app bajo `/Modulo8-Cloud-Basico2/`. Con rutas absolutas (`/assets/...`) los ficheros del build dan 404; con rutas relativas (`./assets/...`) se resuelven bien.
- **`HashRouter` en `router.component.tsx`** — GitHub Pages es hosting estático y no reescribe rutas del servidor. Con `BrowserRouter`, al recargar una ruta interna la página falla; con `HashRouter` las rutas van en el hash (`/#/characters/1`) y la navegación funciona.
- **API pública de Rick and Morty** — Los datos vienen de `https://rickandmortyapi.com/api`, así que no hace falta desplegar un backend propio.

---

## Pasos que he seguido

### 1. Instalar dependencias y subir el código

```bash
npm install
```

```bash
git init
git add .
git commit -m "initial commit"
git branch -M master
git remote add origin https://github.com/jonanoguerales/Modulo8-Cloud-Basico2.git
git push -u origin master
```

### 2. Crear el workflow de GitHub Actions

GitHub solo detecta workflows si están en `.github/workflows/` en la **raíz del repositorio**. Si el archivo está en otra carpeta, no se ejecuta.

Estructura del proyecto:

```
Modulo8-Cloud-Basico2/
├── .github/
│   └── workflows/
│       └── cd.yml
├── src/
├── package.json
├── vite.config.ts
└── README.md
```

He creado `.github/workflows/cd.yml` con la acción oficial `deploy-pages`. El workflow se dispara al hacer push a `master`, instala dependencias, hace el build y publica la carpeta `dist/`.

### 3. Configurar GitHub Pages

En el repositorio de GitHub:

1. **Settings → Pages**
2. En **Build and deployment → Source**, seleccionar **GitHub Actions** (no "Deploy from a branch")
3. Comprobar que la URL de la app es `https://jonanoguerales.github.io/Modulo8-Cloud-Basico2/`

### 4. Primer despliegue

Tras subir el workflow y configurar Pages, un push a `master` dispara el despliegue. Puedo ver el progreso en la pestaña **Actions** del repositorio.

---

## Cómo funciona el despliegue automático

Cada push o merge a `master` ejecuta este flujo:

1. GitHub Actions descarga el código del repo
2. Ejecuta `npm ci` y `npm run build`
3. Sube la carpeta `dist/` como artefacto con `upload-pages-artifact`
4. Publica en GitHub Pages con `deploy-pages`

Uso la acción oficial de GitHub en lugar de subir manualmente a una rama `gh-pages`: no hace falta claves SSH ni pasos extra; GitHub se encarga de publicar el build.

---

## Actualizar el despliegue

Si cambio algo en el código:

```bash
git add .
git commit -m "update"
git push
```

El workflow se ejecuta solo y actualiza la web publicada. No tengo que volver a copiar `dist/` ni tocar otra rama.
