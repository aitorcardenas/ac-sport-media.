---
name: carrusel-panoramico
description: Genera y prepara para Instagram un carrusel continuo/panorámico de 6 diapositivas (1080x1350, formato 4:5) con el estilo editorial oscuro y líneas de pista de AC Sport Media. Úsala cuando el usuario pida el estilo "carrusel-panoramico", "carrusel continuo", o mencione este código de plantilla.
---

# Carrusel Panorámico AC Sport Media (`carrusel-panoramico`)

Esta skill estandariza el estilo de publicación continuo/panorámico para Instagram (`@ac_sportmedia`).

## Estilo visual
- **Lienzo maestro:** `6480 × 1350` (6 diapositivas de `1080 × 1350`, formato 4:5).
- **Fondo:** degradado oscuro `#0A0E16` → `#0F172A` con 5 líneas curvas continuas de pista en azul `#38BDF8` y blanco sutil.
- **Composición continua:** las fotos cruzan los cortes (`x = 1080, 2160, 3240, 4320, 5400`) con sombra suave y borde `#38BDF8` semitransparente.
- **Tipografía:** `Segoe UI` (título de portada a la izquierda de la Slide 1, etiquetas de campeonato arriba de cada zona, CTA en la derecha de la Slide 6 y footer continuo `AC SPORT MEDIA · @ac_sportmedia` + `01 / 06`..`06 / 06`).

## Procedimiento
1. **Seleccionar fotos:** usar las fotos que indique el usuario (o descargar 6 aleatorias de las carpetas de Google Drive en `data.js` dentro de `Redes/`). Revisar con `read_file` la orientación real de cada foto por si alguna necesita `rotate: 90` o `rotate: 270`.
2. **Configurar y generar:** crear un `config.json` basado en `Redes/plantillas/carrusel-panoramico/config.ejemplo.json` ajustando rutas, etiquetas, textos y coordenadas para que ninguna letra quede cortada en los bordes `1080 * k`. Ejecutar:
   ```powershell
   powershell -ExecutionPolicy Bypass -File "Redes\plantillas\carrusel-panoramico\generar_carrusel.ps1" -ConfigPath "<ruta-al-config.json>"
   ```
3. **Verificar visualmente:** inspeccionar `panorama_full.jpg` y las 6 `slide_01.jpg`..`slide_06.jpg` con `read_file` para confirmar orientación, nitidez y continuidad.
4. **Subir a Instagram (borrador):** copiar `slide_01.jpg`..`slide_06.jpg` a `<Artifact Directory Path>/browser_sandbox/uploads/`, abrir `https://www.instagram.com/` con el subagente `browser` (`Model: "flash"`), seleccionar formato **4:5**, pegar el copy de atletismo con hashtags y **detenerse antes de pulsar "Compartir"** para que el usuario lo revise.
