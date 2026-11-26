# Manada Basketball

Portada en React y Vite basada en la referencia facilitada. Usa la cancha, la foto del equipo y el logo de `img/`; los originales se conservan sin cambios. Las tarjetas flotantes y los tres destellos turquesa se dibujan con CSS y SVG.

## Ejecutar

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la dirección que imprime Vite (normalmente `http://127.0.0.1:5173`).

## Compilar

```powershell
npm.cmd run build
npm.cmd run preview
```

El resultado está en `dist/`. Incluye las fuentes locales Anton, Barlow Condensed y Manrope, distribuidas bajo SIL Open Font License.

## Editar

- `src/main.jsx`: textos, navegación y tarjetas.
- `src/styles.css`: composición, adaptación a móviles y animaciones.
- `public/assets/`: la portada usa `logo.png`, `equipo-usuario.png` y las imágenes de la cancha `cancha-completa.webp` y `suelo-cancha.webp`. La imagen del equipo procede del recorte facilitado por el usuario, con su composición y proporciones originales.
- `scripts/refresh-brand.py`: retira el fondo azul exterior del nuevo logo conservando el azul de las letras y el blanco del escudo. No necesita descargar modelos ni generar imágenes.
- `scripts/prepare-cover.py`: prepara las imágenes de la cancha.
- `scripts/use-provided-cutout.py`: convierte el exterior blanco del recorte facilitado por el usuario a transparencia. Conserva el recorte y las posiciones de las personas; no segmenta de nuevo la foto ni recoloca jugadores.
- `scripts/prepare-assets.py`: separación del equipo de su fondo original y limpieza del fondo del logo. Requiere Python, Pillow, OpenCV y el modelo de segmentación indicado en el script únicamente si se quieren volver a preparar las imágenes. Las imágenes conservan los píxeles de la foto original; no se generan imágenes.

La fecha, horario y cifras reproducen la referencia. La portada no recibe inscripciones ni envía datos: los botones abren información del club.
