# Manada Basketball

Portada en React y Vite basada en la referencia blanca y azul `Manada_ Pasión por el básquet.png`. Conserva los espacios de la composición con un botón más compacto, la marca en degradado y tres adornos flotantes suaves. El logo del encabezado es la versión anterior extraída de la referencia. El balón y la marca también proceden de esa imagen, sin generar imágenes.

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

El resultado está en `dist/`. La portada utiliza Poppins con archivos locales y licencia SIL Open Font License incluida.

## Editar

- `src/main.jsx`: textos, navegación, paneles informativos e icono flotante de WhatsApp.
- `src/styles.css`: composición, adaptación a móviles y animaciones.
- `public/assets/`: la portada utiliza `balon-aro.webp`, `logo-portada.png`, `marca-manada.png` y `whatsapp.svg`. El degradado de la marca se aplica con una máscara CSS para conservar su tipografía. Los recursos anteriores se conservan para recuperar versiones previas.
- Las tres decoraciones son SVG y CSS, no interceptan clics y respetan `prefers-reduced-motion`.
- `scripts/prepare-white-cover.py`: prepara la marca y la imagen a partir de la referencia. Solo es necesario ejecutarlo si se quieren volver a preparar los recursos; requiere Pillow, NumPy y OpenCV.

## Desplegar en Vercel

Importa el repositorio en Vercel. `vercel.json` configura Vite, `npm run build` y la salida `dist`. Si se usa la CLI, ejecuta `npx vercel --prod` desde la raíz del proyecto.

## Sección del entrenador

`src/CoachSection.jsx` y `src/coach.css` implementan la composición independiente bajo la portada. Las cuatro capturas de `img` se convierten a WebP en `public/assets/coach/`; la foto `img/pincipal.png` se conserva y se prepara con transparencia mediante `scripts/prepare-coach.py`. El script usa Pillow, NumPy, OpenCV y U2NetP en `.sites-runtime/u2netp.onnx`, sin regenerar el rostro ni cambiar las proporciones del entrenador.

La cronología conserva íntegramente los datos facilitados de 2026, 2025 y 2024. La fotografía principal se muestra de medio cuerpo y ampliada, con las fotografías circulares distribuidas según la referencia. Las animaciones independientes y la entrada de la sección usan CSS e IntersectionObserver. La introducción espera 1,5 segundos tras cargar la portada y se ejecuta una vez por carga, incluidas las recargas desde el inicio; se cancela con interacción manual y se omite para anclas, posiciones restauradas, navegación de regreso y reducción de movimiento.

Para verificar la sección y sus comportamientos: inicia `npm.cmd run dev` y ejecuta `node scripts/check-coach.mjs`. Las capturas de revisión quedan en `.sites-runtime/`.

## WhatsApp

Define `VITE_WHATSAPP_NUMBER` con el número completo, incluido el código de país y sin símbolos, en `.env.local`. Vuelve a compilar para incluirlo en producción. El icono permanece sin destino mientras no se confirme ese número. No envía mensajes automáticamente.

La portada no recibe inscripciones ni envía datos: los botones abren información del club. El enlace de WhatsApp, una vez configurado, abre una conversación por iniciativa del visitante.
