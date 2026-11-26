# Manada Basketball

Portada en React y Vite basada en la referencia blanca y azul `Manada_ Pasión por el básquet.png`. Conserva las proporciones y los espacios de esa imagen; la navegación, los textos y los botones son elementos interactivos. El balón, el logo y la marca se extraen de la referencia, sin generar imágenes.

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
- `public/assets/`: la portada utiliza `balon-aro.webp`, `logo-portada.png`, `marca-manada.png` y `whatsapp.svg`. Los recursos anteriores se conservan para recuperar versiones previas.
- `scripts/prepare-white-cover.py`: prepara la marca y la imagen a partir de la referencia. Solo es necesario ejecutarlo si se quieren volver a preparar los recursos; requiere Pillow, NumPy y OpenCV.

## WhatsApp

Define `VITE_WHATSAPP_NUMBER` con el número completo, incluido el código de país y sin símbolos, en `.env.local`. Vuelve a compilar para incluirlo en producción. El icono permanece sin destino mientras no se confirme ese número. No envía mensajes automáticamente.

La portada no recibe inscripciones ni envía datos: los botones abren información del club. El enlace de WhatsApp, una vez configurado, abre una conversación por iniciativa del visitante.
