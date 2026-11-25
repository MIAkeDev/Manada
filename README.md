# Manada Basketball

Portada en React y Vite basada en la referencia facilitada. Usa exclusivamente la foto del equipo y el logo de `img/`; los originales se conservan sin cambios. Las tarjetas flotantes, los destellos y el balón decorativo se dibujan con CSS y SVG.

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
- `public/assets/`: imágenes preparadas a partir de los archivos originales. `logo.png` usa el nuevo emblema de alta resolución con fondo transparente; `equipo-recortado.webp` elimina los márgenes transparentes para controlar mejor su tamaño.
- `scripts/refresh-brand.py`: retira el fondo azul exterior del nuevo logo conservando el azul de las letras y el blanco del escudo. No necesita descargar modelos ni generar imágenes.
- `scripts/prepare-assets.py`: separación del equipo de su fondo original y limpieza del fondo del logo. Requiere Python, Pillow, OpenCV y el modelo de segmentación indicado en el script únicamente si se quieren volver a preparar las imágenes. Las imágenes conservan los píxeles de la foto original; no se generan imágenes.

La fecha, horario y cifras reproducen la referencia. La portada no recibe inscripciones ni envía datos: los botones abren información del club.
