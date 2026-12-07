# Plenitud & Fuerza 55+

Página web estática diseñada para **GitHub Pages** sobre fitness, salud muscular, movilidad y nutrición para mujeres mayores de 55 años.

## Estructura del proyecto

- `index.html` — Contenido principal y estructura semántica accesible.
- `styles.css` — Estilos responsivos con paleta editorial cálida.
- `script.js` — Pestañas de rutinas, calculadora orientativa de proteína, acordeón de mitos y planificador semanal con guardado automático (`localStorage`).
- `assets/img/vitalidad-55.jpg` — Fotografía principal.
- `.nojekyll` — Evita el procesamiento Jekyll en GitHub Pages para una publicación directa y rápida.

## Cómo subir esta página a GitHub y publicarla gratis con GitHub Pages

### Opción 1: Desde la web de GitHub (sin usar comandos)
1. Inicia sesión en [GitHub](https://github.com) y crea un nuevo repositorio público (por ejemplo: `fitness-55-mujeres`).
2. Haz clic en **Add file > Upload files** y arrastra todos los archivos y la carpeta `assets/` manteniendo la misma estructura.
3. Haz clic en **Commit changes**.
4. Ve a **Settings > Pages** dentro de tu repositorio.
5. En **Source**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)`, y pulsa **Save**.
6. En 1 o 2 minutos tu página estará publicada en `https://TU-USUARIO.github.io/fitness-55-mujeres/`.

### Opción 2: Con Git desde la terminal
```bash
git init
git add .
git commit -m "Primera versión de Plenitud y Fuerza 55+"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/fitness-55-mujeres.git
git push -u origin main
```
Luego activa GitHub Pages en **Settings > Pages > Branch: `main` / `/ (root)`**.
