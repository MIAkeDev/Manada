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

`src/CoachSection.jsx` y `src/coach.css` implementan la composición independiente bajo la portada. Las cuatro capturas de `img` se convierten a WebP en `public/assets/coach/`. La foto actual procede de `img/princi.jpeg` y se prepara con transparencia mediante `scripts/prepare-princi.py`; el archivo original y las versiones previas se conservan. Los scripts usan Pillow, NumPy, OpenCV y U2NetP en `.sites-runtime/u2netp.onnx`, sin regenerar el rostro ni cambiar las proporciones del entrenador.

La cronología conserva íntegramente los datos facilitados de 2026, 2025 y 2024. La fotografía principal se muestra de medio cuerpo y ampliada, con las fotografías circulares distribuidas según la referencia. Un degradado une la portada con la sección, sin separadores rígidos. La introducción espera 1,5 segundos y baja durante 2,4 segundos con una curva progresiva controlada por requestAnimationFrame; limita saltos entre fotogramas y permite interrumpirla con interacción manual o al cambiar de pestaña. Se mantiene la omisión para anclas, posiciones restauradas, navegación de regreso y reducción de movimiento.

Para verificar la sección y sus comportamientos: inicia `npm.cmd run dev` y ejecuta `node scripts/check-coach.mjs`. Las capturas de revisión quedan en `.sites-runtime/`.

## El club

La vista `#club` reutiliza el encabezado del inicio y muestra una portada horizontal con la cancha y el recorte del equipo facilitado por el usuario. `src/ClubPage.jsx` y `src/club.css` contienen la descripción, horarios de Baby Basket (5 a 8 años, 5:00–6:15 p. m.) y Minibasket (9 a 12 años, 6:15–7:30 p. m.), ubicación en Campo Deportivo Garrincha–Miramar y acceso al formulario. Los días de entrenamiento se coordinan por WhatsApp, pues no se proporcionaron días concretos.

El reel `DblKOLSRhJp` utiliza el reproductor incrustado de Instagram, cargado al aproximarse a esa sección. Mantiene un enlace directo al reel. La reproducción y disponibilidad dependen de Instagram.

El equipo utiliza el recorte y las sombras suministrados en `img/equipo-recorte-usuario.png`, preparado previamente con exterior transparente en `public/assets/equipo-usuario.png`. La portada se funde con el contenido mediante degradados; el resto de secciones comparte un fondo continuo, tarjetas translúcidas y decoraciones flotantes ligeras. La navegación entre Inicio y El club usa View Transitions cuando el navegador lo admite, y los diálogos animan su apertura y cierre. Las anclas tienen desplazamiento suave; todas las animaciones respetan la preferencia de reducción de movimiento.

## Contacto e inscripciones

El icono flotante y el formulario de inscripciones abren WhatsApp al número de la academia, `+51 932565916`. El formulario valida los campos obligatorios y prepara un mensaje; el visitante confirma el envío en WhatsApp. Los datos no se guardan en el sitio.

La navegación muestra Inicio, El club e Inscripciones. Debajo del botón principal están los enlaces a Instagram y TikTok. `Únete al equipo` queda reservado para el grupo: define `VITE_WHATSAPP_GROUP_URL` en `.env.local` y vuelve a compilar cuando se disponga del enlace. Mientras tanto, muestra un aviso de próxima disponibilidad.
