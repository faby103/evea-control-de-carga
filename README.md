## Novedades en v12.4.0.39 (sobre base v12.4.0.38)
- **Wave Grid 3D más sutil y premium (`initEveaWaveGridV39`):** base oscurecida a `#090b0d` con cubos `#0e1114`, menor saturación verde en el relieve y los biseles, propagación más lenta/amplia y seguimiento del cursor más suave.

## Novedades en v12.4.0.39 (sobre base v12.4.0.37)
- **Wave Grid con relieve 3D tipo `video_1.mp4` en verde EVEA:** se reemplazó el aura/anillos DOM por cubos con bisel superior/izquierdo iluminado y sombra inferior/derecha, ondas expansivas al mover o hacer clic con el mouse y supresión sobre el tótem del cargador.

## Novedades en v12.4.0.39 (sobre base v12.4.0.36)
- **Seguimiento fluido del mouse:** se añadió `.evea-mouse-wave-aura` con interpolación suave (`window` `pointermove`), halo verde EVEA y anillos de onda al mover el cursor, manteniendo la supresión de líneas verdes sobre el tótem del cargador.

## Novedades en v12.4.0.39 (sobre base v12.4.0.35)
- **Supresión directa del Wave Grid en el canvas detrás del cargador:** se reemplazó el escudo DOM radial por atenuación geométrica dentro del bucle del canvas (`initEveaWaveGridV34`) sobre la zona del tótem (`nx ~ 0.865`), eliminando las líneas verdes que cruzaban el cargador sin dejar manchas ni bordes visibles.

## Novedades en v12.4.0.39 (sobre base v12.4.0.34)
- **Escudo oscuro en zona del cargador:** se agregó `.evea-charger-grid-shield` detrás del tótem de carga (entre el canvas de ondas y la grilla del puzzle) para evitar que las líneas verdes del Wave Grid atraviesen el cargador si el PNG tiene semitransparencias en esa zona.

## Novedades en v12.4.0.39 (sobre base v12.4.0.33)
- **Fondo Wave Grid más claro + onda verde EVEA (`initEveaWaveGridV34`):** base subida a `#0d0f12` con cubos `#161a1d` y onda en verde EVEA (`#22c55e`) muy sutil en relleno y borde al propagarse.

## Novedades en v12.4.0.39 (sobre base v12.4.0.32)
- **Fondo Wave Grid en gris oscuro sutil (`initEveaWaveGridV33`):** grilla de cubos mate en `#050506` / `#0a0a0a` con ondas que se propagan solas suavemente y responden al movimiento del cursor, detrás de `images/auto_color.png`.
- **Fondo transparente asegurado:** `.evea-puzzle-grid` queda con `background: transparent !important` y `mix-blend-mode: normal` para que el auto y el cargador queden nítidos sobre la grilla.

## Novedades en v12.4.0.39 (sobre base v12.4.0.31)
- **Soporte nativo para `images/auto_color.png` (fondo transparente):** se actualizó la referencia del rompecabezas de 288 piezas a `images/auto_color.png` en HTML, CSS, JS y Service Worker.
- **Sin `mix-blend-mode`:** se quitó `mix-blend-mode: lighten` (`normal`) y se dejó el canvas animado oscuro al 100% de opacidad detrás del PNG transparente para conservar los negros profundos del vehículo y del tótem de carga.

## Novedades en v12.4.0.39 (sobre base v12.4.0.30)
- **`mix-blend-mode: lighten` en la grilla del puzzle:** permite que el fondo animado oscuro (`#000000` + estelas y resplandor EV en canvas) se vea a través del fondo negro de `images/auto_color.jpg` sin perder los colores ni la nitidez del vehículo.
- **`isolation: isolate`** en `#eveaPuzzleStage` y opacidad del canvas ajustada a `0.95`.

## Novedades en v12.4.0.39 (sobre base v12.4.0.29)
- **Fondo animado oscuro detrás del puzzle:** canvas liviano en `#000000` con estelas y resplandor EV muy sutiles detrás de la grilla de 288 piezas (`#eveaPuzzleStage`), sin bucles de `MutationObserver` ni afectación al resto de la PWA.

## Novedades en v12.4.0.39
- **Solo rompecabezas de 288 piezas:** se eliminaron por completo el pulso de transferencia EV y la respiración de carga posterior (incluyendo el `MutationObserver` asociado), dejando únicamente el armado de 288 piezas sobre `images/auto_color.jpg`.

## Novedades en v12.4.0.39 (sobre base v12.4.0.39)
- **Fix de congelamiento:** guardias anti-bucle (`lastCompleteState` e `isPulsing`) en `initEveaChargePulseV28` para evitar el bloqueo del hilo principal al abrir `index.html`.

## Novedades en v12.4.0.39 (sobre base v12.4.0.39)
- **Pulso de transferencia EV + respiración de carga:** al completarse el puzzle de 288 piezas, viaja un pulso de energía desde el cargador hacia el vehículo y queda una respiración verde suave en reposo (respetando `prefers-reduced-motion`).

## Novedades en v12.4.0.39 (sobre base v12.4.0.25)
- **Eliminación de línea horizontal negra:** solape subpíxel (`+1px` / `-0.5px`) en las 288 piezas de `images/auto_color.jpg` al cerrar el puzzle para evitar huecos por redondeo del navegador, conservando el efecto de armado y el punto de carga final.

## Novedades en v12.4.0.39 (sobre base v12.4.0.24)
- **Puzzle de 288 piezas más chicas (24×12):** grilla más fina sobre `images/auto_color.jpg` con división negra sutil durante el armado y cierre limpio (`.is-complete`) sin líneas ni cortes al terminar.

## Novedades en v12.4.0.39 (sobre base v12.4.0.23)
- **Puzzle de 120 cuadrados (15×8):** reemplaza los polígonos irregulares con huecos por una grilla exacta de 120 piezas sobre `images/auto_color.jpg`, sin línea verde final y con el punto de carga cerrando al final.

## Novedades en v12.4.0.39 (sobre base v12.4.0.22)
- **Línea verde eliminada:** se quitó por completo el barrido/línea verde final del CSS y del JS.
- **Rompecabezas sin huecos ni cortes:** 10 piezas irregulares encastradas con proporción *cover* exacta sobre `images/auto_color.jpg`, armando primero el vehículo y al final el punto de carga.

## Novedades en v12.4.0.39 (sobre base v12.4.0.21)
- **Rompecabezas irregular (polígonos `clip-path`):** 9 piezas irregulares encastradas sobre `images/auto_color.jpg`, armando primero el vehículo y al final el punto de carga.
- **Línea verde final:** barrido de luz verde (`evea-puzzle-scanline`) al completarse el armado, manteniendo intactos el logo, el modo claro con botones negros y los cálculos de la Google Sheet.

## Novedades en v12.4.0.39 (sobre base v12.4.0.20)
- **Ruta corregida a `images/auto_color.jpg`:** se reemplazó `auto_color_2.jpg` por `images/auto_color.jpg`.
- **Encastre exacto del rompecabezas:** cálculo en píxeles con proporción *cover* y re-ajuste en `resize` para que las 32 piezas encastren sin cortes ni desfasajes, dejando el punto de carga al final.

## Novedades en v12.4.0.39 (sobre base v12.4.0.19)
- **Rompecabezas con `auto_color_2.jpg` en lugar del video:** grilla de 32 piezas (8×4) donde primero se arma el vehículo y **al final encastra el punto de carga** (con destello verde suave). Incluye re-armado al hacer clic, sin botones extra ni telemetría.

## Novedades en v12.4.0.39 (sobre base v12.4.0.18)
- **Patrones DaisyUI en CSS/JS vanilla:** tokens semánticos (`--evea-b1`, `--evea-border`, `--evea-focus`), estados de foco nítidos en inputs/selects de la calculadora, badges compactos (`.evea-badge`, `.evea-badge--lfp`) y helper de alertas no intrusivas (`window.eveaToast`).
- **Base intacta:** conserva la portada única con `videos/video_1.mp4` (micro-zoom, tinte sutil y *crossfade* de loop), el modo claro con botones negros, Open Graph, favicons, Magic UI vanilla y los cálculos de la Google Sheet.

## Novedades en v12.4.0.39 (sobre base v12.4.0.17)
- **Micro-zoom en hover / foco:** escala suave (`1.035`) al pasar el cursor, enfocar por teclado o tocar en móvil.
- **Tinte de color dinámico sutil:** oscilación leve de `hue-rotate` y saturación sobre el video sin alterar el logo ni el modo claro.
- **Sincronía con el loop:** *crossfade* corto en `eveaVideoLoopVeil` al acercarse al final y al reiniciar `videos/video_1.mp4`.

## Novedades en v12.4.0.39 (sobre base limpia v12.4.0.14)
- **Una sola portada:** se restauró `videos/video_1.mp4` (autoplay, muted, loop, playsinline) dentro de `#eveaCarLightsLayer` en `#sec-inicio`, eliminando el duplicado de portadas y manteniendo intactos el logo, los textos del hero, el medidor y los marquees.
- **Sin botones extra ni telemetría:** solo un revelado blur suave en el video respetando `prefers-reduced-motion`.

## Novedades en v12.4.0.39 (sobre base v12.4.0.13)
- **Magic UI vanilla (seguro):** spotlight sutil tipo Magic Card en tarjetas, soporte de borde activo (`.magic-shine-active`) y Number Ticker no destructivo sobre resultados numéricos, respetando `prefers-reduced-motion`, el modo claro con botones negros y los cálculos de la Google Sheet.

## Novedades en v12.4.0.39 (sobre base v12.4.0.12)
- **Enlaces de favicon completos:** se agregaron `favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`, `android-chrome-192x192.png` y `android-chrome-512x512.png` apuntando a `./favicon_io/`.

## Novedades en v12.4.0.39 (sobre base limpia v12.4.0.11)
- **Open Graph, Twitter Cards y meta SEO:** se agregaron las etiquetas `og:*`, `twitter:*`, `description` y `canonical` en `<head>` apuntando a `https://evea-movilidad.com.ar/` con `images/auto_color.jpg`, sin modificar la interfaz, el modo claro ni los cálculos.

## Novedades en v12.4.0.39
- **Botones en modo claro con texto negro:** se forzó `color: #0b0f17` (texto e íconos) en `.btn-secondary`, `.bms-info-trigger`, `#bmsOpenDegradacionBtn` (`Degradación`) y `#eveaOpenAutonomyModalBtn` (`Autonomía por año (gráfico)`) cuando está activo `[data-theme="light"]`.

## Novedades en v12.4.0.39
- **Modo claro en selector de marca:** se agregó el box claro (`#f1f5f9` con borde sutil) para `.evea-logo-box-dark` y se forzó `filter: brightness(0) saturate(100%)` en `img.logo-negro` dentro de `#brandPickerModal` para que el logo de MG se vea negro en modo claro.

## Novedades en v12.4.0.39
- **Modo claro con letras negras:** se ajustaron `.evea-sim-skeleton`, el modal `#eveaAutonomyYearModal` (fondo, tabla, encabezados) y las etiquetas/grilla del canvas para usar `#0b0f17` en modo claro.

## Novedades en v12.4.0.39
- **Gráfico del modal ligado a `window.__eveaLastDegSimulation`:** cada vez que `drawDegLineChart` dibuja la simulación activa, publica su `series`, `prof` (incluyendo color), `fastKey`, `kmPerMonth` y `upToMonth`, de modo que el modal de autonomía por año refleja exactamente los datos de cada simulación.

## Novedades en v12.4.0.39
- **Sincronización real del perfil activo en el modal:** se corrigió la detección del perfil mostrado en el simulador (`bmsDegProfileDisplayInput`) para que el gráfico y la tabla `A0`–`A10` coincidan con el perfil, potencia y `km/mes` activos.
- **Skeleton selectivo en simulación:** efecto shimmer únicamente en los botones con acción del simulador (`Simular desde 100 %`, `Autonomía por año`, selectores de vehículo/perfil) y en el input `bmsDegKmMonthInput`.

## Novedades en v12.4.0.39
- **Sincronización en vivo del modal de autonomía por año:** el gráfico y la tabla de `#eveaAutonomyYearModal` ahora se recalculan y redibujan automáticamente al cambiar `bmsDegKmMonthInput` (km/mes), `bmsFastChargeSelect` (potencia de carga rápida), `[data-deg-profile]` (perfil de carga) o `vehicleSelect` (vehículo activo), tanto si el modal está abierto como al volver a abrirlo.

## Novedades en v12.4.0.39
- **Fix de apertura del modal de autonomía por año:** se agregaron los estilos base faltantes de `#eveaAutonomyYearModal` (`.evea-modal-backdrop`, `.evea-modal-card`, `.evea-modal-head`, `.evea-modal-body`) y delegación de eventos para que el botón abra el modal con el gráfico y la tabla.

## Novedades en v12.4.0.39
- **Modal de autonomía estimada por año (0 a 10 años):** se agregó el botón `Autonomía por año (gráfico)` en la sección de degradación que abre un modal con gráfico en canvas y tabla anual (SOH, km estimados y kWh restantes) del vehículo activo.

## Novedades en v12.4.0.39
- **Recalibración de curva de degradación a 10 años (LFP / packs chicos como JMEV Easy 3):** se ajustaron `initDrop` y `annualRate` en `DEG_PROFILES` (`js/app.js`) para reflejar de forma más realista el envejecimiento calendario + ciclado a 10 años (~10,5 % en carga lenta domiciliaria y ~14,9–16,6 % en uso intensivo con carga rápida, equivalente a ~25,2–27,1 kWh restantes sobre 30,24 kWh).
- **Paquete liviano:** se excluyeron únicamente `images/`, `videos/` y `favicon_io/`, manteniendo el resto de los archivos del proyecto.

## Novedades en v12.4.0.39
- **Efecto box (#292828) en logos blancos:** se envuelve cada `img.logo-negro` en `#brandPickerModal` dentro de `.evea-logo-box-dark` en modo oscuro para conservar el recuadro redondeado `#292828` con borde y sombra sin que `filter: invert(1)` invierta la caja.

## Novedades en v12.4.0.39
- **Logo de MG blanco en modo oscuro:** se añadió regla CSS y refuerzo en `js/app.js` para que el logo de MG en `#brandPickerModal` quede blanco (`brightness(0) invert(1)`) sin caja oscura en modo oscuro.

## Novedades en v12.4.0.39
- **Hero por estados sincronizados (sin video activo):** se reemplazó `#eveaHeroVideo` por `#eveaHeroStatesStage` (`citycar_off.jpg` → `abre_auto.png` → `citycar_on.jpg` / `citycar_guinio.jpg` → `cierre_auto.png`), dejando `videos/video_1.mp4` comentado como respaldo.
- **Pausa automática en segundo plano:** el ciclo se detiene cuando la pestaña queda oculta para ahorrar batería y GPU en móviles.

## Novedades en v12.4.0.39
- **Rutas de íconos PWA corregidas al ZIP real:** se alinearon `manifest.webmanifest`, `index.html` y `sw.js` a `favicon_io/android-chrome-192x192.png`, `favicon_io/android-chrome-512x512.png` y `favicon_io/apple-touch-icon.png` (que sí existen dentro de `evea.zip`), manteniendo intactos el video, las imágenes y los cálculos de la Google Sheet.

## Novedades en v12.4.0.39
- **Diagnóstico y refuerzo PWA:** se alineó `start_url` a `./` en `manifest.webmanifest`, se añadió `updateViaCache: 'none'` al registro de `./sw.js`, se limpió el `theme-color` duplicado, se reforzó `manifest-src`/`worker-src` en CSP si existía y se mejoró el fallback de navegación en `sw.js`.

## Novedades en v12.4.0.39
- **Rutas alineadas a tus archivos de íconos (sin crear imágenes):** `manifest.webmanifest` apunta a `android-chrome-192x192.png` y `android-chrome-512x512.png`, e `index.html` usa `./apple-touch-icon.png` en la raíz (junto a `favicon.ico`, `favicon-16x16.png` y `favicon-32x32.png`).

## Novedades en v12.4.0.39
- **Sin íconos generados en el ZIP:** se retiraron `images/icon-192.png` y `images/icon-512.png` del paquete manteniendo las referencias en `manifest.webmanifest` y `index.html` para que uses tus propios archivos.

## Novedades en v12.4.0.39
- **Íconos PNG reales incluidos para PWA (`images/icon-192.png` y `images/icon-512.png`):** se reemplazó `images/asistente.jfif` (`image/jpeg`) en `manifest.webmanifest` y `apple-touch-icon` por PNG reales de 192×192 y 512×512 incluidos dentro del ZIP, cumpliendo los requisitos estrictos de instalación de Chrome/Android y Safari/iOS.

## Novedades en v12.4.0.39
- **Refuerzo PWA instalable:** se añadió `id: "./"` en `manifest.webmanifest`, rutas `./manifest.webmanifest` y `./images/asistente.jfif` en `index.html`, precaché de `./manifest.webmanifest` en `sw.js` y captura de `beforeinstallprompt` en `js/app.js`.

## Novedades en v12.4.0.39
- **Controlador único de video sin duplicados:** se eliminaron los listeners `timeupdate` duplicados en `js/app.js` y en móvil (`<= 768px`) se usa `loop` nativo con reset automático de overlays al volver a `0`, evitando trabas del decodificador.

## Novedades en v12.4.0.39
- **Estabilidad de video en móvil:** `sw.js` ahora excluye peticiones `Range` y archivos multimedia (`.mp4`, `.webm`, `.mov`, `.m4v`, `.mp3`, `.wav`) para que el celular reproduzca `videos/video_1.mp4` en streaming nativo sin tirones ni cortes al reiniciar el bucle.
- **Optimización GPU y texto protegido en `<= 768px`:** se desactivó `mix-blend-mode: lighten` y el gradiente radial pesado sobre las manos en móvil, y se fijó `z-index: 6` en `.evea-cinema-layout` para que la mano nunca pise ni corte `DIFERENTE`.

## Novedades en v12.4.0.39
- **Apertura adelantada unas milésimas:** se adelantó la ventana de `images/abre_auto.png` a `0.22 s–1.95 s` con pulsación a los `180 ms` y entrada más ágil (`280 ms` / `340 ms`) para anticipar el encendido de las luces del video.

## Novedades en v12.4.0.39
- **Apertura con mano y control remoto (`images/abre_auto.png`):** al encender las luces del video (entre ~0,85 s y 2,6 s) aparece la mano presionando apertura con pulso celeste/turquesa y destello suave, manteniendo el cierre con `images/cierre_auto.png` antes del fundido final.

## Novedades en v12.4.0.39
- **Extensión PNG en cierre de auto:** se actualizó la referencia de la mano con el control remoto a `images/cierre_auto.png`.

## Novedades en v12.4.0.39
- **Animación de cierre con mano y control remoto (`images/cierre_auto.png`):** ~2,1 s antes de que termine `videos/video_1.mp4` aparece la mano con la llave desde abajo a la derecha (integrada con `mix-blend-mode: lighten`), simula el clic en el botón de cierre con un pulso ámbar y dispara un doble destello sutil en el marco justo antes del fundido a negro y reinicio del bucle.

## Novedades en v12.4.0.39
- **Crossfade con apagado al final y encendido al principio:** en `js/app.js` y `css/styles.css` se agregó un fundido a negro (`opacity: 0`) unos 0,55 s antes del final del video, reinicio a `currentTime = 0` y fundido de entrada suave al arrancar cada ciclo.

## Novedades en v12.4.0.39
- **Cierre de loop sin salto/flash en `video_1.mp4`:** se reemplazó el reinicio nativo de `<video loop>` por un control limpio en `js/app.js` que re-dispara `currentTime = 0; play()` en `ended` (y mantiene el `poster` limpio / `preload="auto"`), eliminando el parpadeo al terminar el clip.

## Novedades en v12.4.0.39
- **Solo video sin imagen de fondo ni efecto al entrar:** se eliminó `poster="images/citycar_on.jpg"` de `#eveaHeroVideo`, se quitó el velo/fade del loop (`is-loop-softening` / `evea-video-loop-veil`) y se dejó fondo negro sólido (`#000000`) para que el video arranque y se repita limpio.

## Novedades en v12.4.0.39
- **PWA restaurada para instalar en móvil:** se agregó `manifest.webmanifest`, etiquetas `apple-mobile-web-app-*` / `theme-color` en `index.html`, registro relativo de `./sw.js` en `js/app.js` y rutas relativas en `sw.js`.

## Novedades en v12.4.0.39
- **Fix video al 100 % en móvil:** se forzó `position: absolute; inset: 0; width: 100%; height: 100%` en `.evea-video-hero-layer` dentro de `#eveaCinemaStage` (en móvil y PC) para eliminar la franja angosta vertical y mantener intacto el hero.

## Novedades en v12.4.0.39
- **Base v12.3.1.21 con solo video al 100 %:** se reemplazaron las 4 imágenes estáticas de `#eveaCarLightsLayer` por `videos/video_1.mp4` al 100 % del ancho con loop suave, manteniendo intacto el hero de "EL FUTURO SE MUEVE DIFERENTE", el logo, las transiciones, el esqueleto y los cálculos.

## Novedades en v12.4.0.39
- **Fix cierre del menú Herramientas EVEA:** se reemplazó la llamada `closeToolsMenu()` por la función real `closeToolsSheet()` en `[data-open-section]` para que el submenú se cierre automáticamente al tocar cualquiera de los 5 botones.

## Novedades en v12.4.0.39
- **Fix SyntaxError en `js/app.js`:** se eliminó el cierre duplicado `});` en el listener de `[data-open-section]` que provocaba `Uncaught SyntaxError: Unexpected token '}'` en consola.

## Novedades en v12.4.0.39
- **Breathing Skeleton (0.5 s) en Herramientas EVEA:** los 5 botones del menú (`Puntos de Carga`, `Asistente EVEA`, `Noticias`, `Balanceo y Degradación` y `Sponsors EVEA`) ahora muestran el esqueleto animado durante **500 ms** antes de revelar su subsección.

## Novedades en v12.4.0.39
- **Breathing Skeleton exacto por sección (0.5 s):** en vez de 3 tarjetas genéricas, cada sección muestra ahora su propio esqueleto fiel al layout real (`sec-catalogo`: encabezado + filtros + buscador + banner patrocinado + 6 tarjetas de auto con badge, miniatura, grilla 2x2 y 2 botones; `sec-calculadora`: 4 tarjetas KPI + formulario + tabs; `sec-inicio`: marco hero + marquesina).

## Novedades en v12.4.0.39
- **Breathing Skeleton Loader (0.5 s) al cambiar de sección:** se incorporó la tarjeta esqueleto con efecto *Wave • lift • light* (avatar, badge, bloque media, 3 líneas, 3 chips y botón) que se muestra durante **500 ms** y luego hace fade-out revelando la sección real.

## Novedades en v12.4.0.39
- **Crossfade real + Shared Element (sin velo encima):** se quitó el overlay/shimmer que tapaba las secciones y se implementó un cruce real de opacidad (`evea-xfade-out` / `evea-xfade-in`) junto con el viaje FLIP del título de sección (`evea-shared-title-ghost`) inspirado en el segundo video.

## Novedades en v12.4.0.39
- **Rollback a base v12.3.1.12 + Efecto Parallax:** se restauró la estructura original de `#sec-inicio` / `#eveaCarLightsLayer` de `v12.3.1.12` (sin el zoom/recorte de `v12.3.1.13`) y se sumó un parallax suave por puntero, scroll y giroscopio con `requestAnimationFrame` y soporte para `prefers-reduced-motion`.

## Novedades en v12.4.0.39
- **Sincronización completa al usar 'Usar en calculadora':** al seleccionar un vehículo desde el catálogo, ahora se dispara `change` en el selector, se sincronizan los inputs readonly (`calcVehicleDisplayInput` / `bmsDegVehicleDisplayInput` / `ecoVehicleDisplayInput`) y se recalculan las tarjetas KPI (`Enchufe`, `Ahorro`, `Vehículo`, `Vs. naftero`) además del panel eco.

## Novedades en v12.4.0.39
- **Fix contraste en modo claro (`.vehicle-actions`):** los botones `Usar en calculadora` e `Info total` ahora usan texto oscuro (`#0f172a`) sobre fondo claro (`#e2e8f0` / `#cbd5e1`) en `:root[data-theme="light"]` para evitar texto blanco ilegible.

## Novedades en v12.4.0.39
- **Retardo mínimo visible en Skeleton Loader:** se añadió un hold de ~650 ms en carga inicial y ~750 ms en recargas/consultas a Google Sheets (`gviz`), con fade-out suave y mayor contraste en el shimmer para que el efecto se note sin bloquear la app.

## Novedades en v12.4.0.39
- **Skeleton Loader global:** efecto shimmer adaptado a modo oscuro y claro (con soporte para `prefers-reduced-motion`) en grillas de catálogo, novedades, flyers, puntos de carga, dudas, selectores de marca/modelo y recargas desde Google Sheets.

## Novedades en v12.4.0.39
- **Lectura directa desde Google Sheets (`U` / `V`):** se agregó `fetchEveaSheetEditorial()` en `js/app.js` para leer `perfilIdeal` (columna `U`) y `tipsUso` (columna `V`) desde la pestaña `Untitled` (`gid=2079314614`) con fallback local si no hay conexión.
- **Cache busting / SW:** versión actualizada a `12.4.0.39` en `index.html`, `css/styles.css`, `js/app.js`, `sw.js` y `README.md`.

## Novedades en v12.4.0.39
- **Ficha editorial breve (`perfilIdeal` / `tipsUso`):** se incorporó un mapa editorial por vehículo en `js/app.js` (listo para sincronizar con las columnas `perfilIdeal` y `tipsUso` de Google Sheets sin alterar cálculos) y estilos `.evea-editorial-box` en `css/styles.css`.

## Novedades en v12.4.0.39
- **Fix definitivo logos oscuros (solo modo oscuro y en marcas):** se descubrió que `background: #292828` / `#171a1f` estaba puesto directamente en el `<img>`, haciendo que `filter: brightness(0) invert(1)` invirtiera toda la caja en un rectángulo blanco. Ahora `#brandPickerModal .evea-picker-thumb.logo-negro` usa `background: transparent !important; border: none !important; box-shadow: none !important;` con `filter: brightness(0) invert(1) !important; opacity: 0.9 !important;` y el helper JS se aplica únicamente dentro de `#brandPickerModal`.

## Novedades en v12.4.0.39
- **Fix logos en modo oscuro:** se retiró `.logo-negro` (que invertía imágenes con fondo blanco sólido en rectángulos claros) y se restauró la presentación limpia de los emblemas en el selector de marcas y modelos.

## Novedades en v12.4.0.39
- **Visibilidad de logos oscuros (`.logo-negro`):** se agregó la regla CSS solicitada (`filter: brightness(0) invert(1); opacity: 0.9;`) con compatibilidad para el selector de tema actual de EVEA y marcado automático de marcas con logos oscuros (Audi, BYD, JAC, Smart, Volvo, Arcfox, Renault, JMEV, Jetour, Maxus, ORA, Geely y Forthing).

## Novedades en v12.4.0.39
- **Fix definitivo en Asistente EVEA (`#eveaDudaModal`):** se corrigió la colisión de clase `.evea-lightbox-backdrop` (que ocultaba el fondo oscuro del modal de dudas) y se aplicó fondo 100% opaco en `#eveaDudaModal` tanto en modo oscuro como en modo claro, manteniendo intacto el lightbox de imágenes (`#eveaImgLightboxModal`).

## Novedades en v12.4.0.39
- **Fix Asistente EVEA (superposición de modales):** se elevó el `z-index` de `.saving-modal-backdrop`, `.bms-info-backdrop` y sus tarjetas a `9990` / `9995`, con fondo opaco (`#14191f` en oscuro, `#ffffff` en claro) y scrim oscuro `rgba(4, 7, 11, 0.84)` para evitar que el texto de las tarjetas de Dudas se encime con el modal abierto.

## Novedades en v12.4.0.39
- **Modo claro corregido:** se agregaron overrides específicos para `[data-theme="light"]` en `.evea-modal-top-cap-banner`, `.evea-modal-kpi-grid-4` y el lightbox, garantizando contraste AA sin alterar el modo oscuro.

## Novedades en v12.4.0.39
- **Tope real en batería arriba:** banner destacado al inicio del modal con el tope real en batería (`~3,0 kW` en JMEV Easy 3 o el valor correspondiente del modelo).
- **Grilla 4 columnas en PC / 2 en móvil:** `.evea-modal-kpi-grid-4` con ajuste tipográfico para evitar desbordes o cortes bruscos.

## Novedades en v12.4.0.39
- **11 columnas expandidas en la info del auto:** se integraron `conectorAc`, `conectorDc`, `cargaRapidaDcKw`, `tiempoDc10_80Min`, `potenciaCv`, `torqueNm`, `traccion`, `quimicaBateria`, `v2lSoporte`, `segmento` y `origenImportacion` (sin precios) tanto en la ficha técnica como en el modal **Detalles del vehículo**, priorizando los datos del Sheet/catálogo y con fallback embebido para los 49 modelos.

## Novedades en v12.4.0.39
- **Click en imagen para agrandar:** se agregó lightbox (`#eveaImgLightboxModal`) al hacer clic en la imagen del vehículo en el modal de detalles o en la ficha técnica.
- **Columna `pantallaMultimedia` (T):** se incorporó el campo **Pantalla multimedia** en el modal de detalles y en la ficha técnica, con soporte directo para el Google Sheet y valores verificados en web.

## Novedades en v12.4.0.39
- **Columnas Q, R y S del Google Sheet integradas:** se agregaron `cicloBase` (Ciclo base), `autonomyWltp` (Autonomía WLTP) y `garantiaBateria` (Garantía batería) tanto en el modal **Detalles del vehículo** como en la ficha técnica, sincronizando automáticamente con el vehículo seleccionado.

## Novedades en v12.4.0.39
- **Ajuste móvil en la escena de entrada:** se compactó y alivianó `.evea-cinema-purpose` en pantallas `<= 768px` (y `<= 480px`) para que no tape las luces del auto ni choque con el logo oficial de EVEA.

## Novedades en v12.4.0.39
- **Video de Chargebox restaurado:** se volvió a mostrar `videos/chargebox.mp4` (`#eveaCalcSponsorMediaBox`) a la izquierda del card patrocinado **Wallbox 7.4 kW**, tal como en la captura de referencia.
- **Frase Hero más premium:** se rediseñó `#eveaCinemaPurpose` (*«Calculá tu ahorro en kWh, cuidá la batería y ubicá cargadores.»*) con tipografía `Inter Tight`, tarjeta glassmorphism sutil, borde luminoso izquierdo en `#14D9C4` y mayor presencia visual.

## Novedades en v12.4.0.39
- **Propósito de la web en la entrada:** se sumó una línea breve y profesional (*«Calculá tu ahorro en kWh, cuidá la batería y ubicá cargadores.»*) dentro de `.evea-wallbox-col` en la escena de entrada, manteniendo todos los efectos visuales.

## Novedades en v12.4.0.39
- **Inicio limpio (solo el segundo bloque animado):** se quitó el hero con mockup (`#eveaHeroMockupBlock`) y se dejó únicamente la escena animada del auto (`.evea-cinema-led-frame`) con todos sus efectos intactos.
- **Acabado premium:** marco refinado con borde sutil, halo en `#14D9C4` y sombra profunda, preservando el resto de `v12.3.0.2` (grilla 2×2 en PC, botones 48px, WCAG AA, sin video en la calculadora y box de marcas `#292828` en modo oscuro).

## Novedades en v12.4.0.39
- **Hero reescrito (claridad en 5 segundos):** deja claro qué es EVEA, para quién es (conductores de eléctricos en Argentina) y por qué es mejor (datos reales en kWh y tarifas locales), con un solo CTA primario (`Abrir calculadora`, 48px) y una acción secundaria ghost link (`Ver puntos de carga`).
- **Video de calculadora removido:** se quitó `#eveaCalcSponsorMediaBox` / `chargebox.mp4` de la calculadora; el video del auto queda únicamente en **Inicio**.
- **Grilla 2×2 en PC:** tanto las 4 tarjetas de **Calculadora** (`#eveaBentoSummary4`) como las 4 de **Puntos de Carga** (`#eveaPuntosBento4`) quedan en **2 filas × 2 columnas** en desktop y móvil.
- **Accesibilidad y performance:** tap targets mínimos de `44×44px` en móvil con `8px` de separación, botones de `48px`, texto base `16px` con contraste WCAG AA, `loading="lazy"` en imágenes debajo del pliegue y estilos `.evea-skeleton` para estados de carga.

## Novedades en v12.4.0.39
- **Hero con mockup del producto + Parallax:** se reemplazó el bloque de video del hero por un mockup interactivo estilo app móvil (`#eveaHeroMockupBlock`) con titular de 6 palabras (*«Ahorrá cada kilómetro con tu eléctrico»*), un único CTA (`Abrir calculadora`) y capas parallax suaves al hacer scroll.
- **Desktop 1920 px y Mobile 390 px:** grilla de 12 columnas, espaciados múltiplos de `8 px`, máximo 2 tipografías (`Inter Tight` + `Inter`), un solo color de acento (`#14D9C4`) y estados hover/active en todos los botones.

## Novedades en v12.4.0.39
- **Hero con video + CTA único:** se agregó el hero con `videos/chargebox.mp4`, titular de 6 palabras (*«Calculá cuánto ahorrás con tu eléctrico»*) y un solo botón principal (`Abrir calculadora`).
- **Sistema de diseño oscuro premium (desktop 1920px):** grilla Bento de 12 columnas, espaciados en múltiplos de `8px` (`8/16/24/32/48/64px`), máximo 2 tipografías (`Inter Tight` + `Inter`) y un solo color de acento (`#14D9C4`).
- **Estados hover y presionado (`:active`)** en todos los botones y **animaciones de aparición al hacer scroll** vía `IntersectionObserver`.
- **Sin cambios en funciones:** calculadora, Google Sheets, Puntos de Carga (3 iniciales + 2 con «Cargar más»), modales, BMS/degradación y box de marcas `#292828` en modo oscuro se mantienen intactos.

## Novedades en v12.4.0.39
- **Fondo `#292828` en el box de marcas (modo oscuro):** se actualizó el fondo y borde del contenedor del logo a `#292828` en modo oscuro, sin modificar el modo claro.

## Novedades en v12.4.0.39
- **Fondo `#4d4d4d` en el box de marcas (modo oscuro):** se aplicó `#4d4d4d` con mayor especificidad sobre `#brandPickerModal .evea-picker-thumb` para pisar la regla previa que lo dejaba oscuro, sin tocar el modo claro.

## Novedades en v12.4.0.39
- **Fondo del logo en modo oscuro:** se aclaró el `background` interior del box del logo (`#464c54`) manteniendo el borde definido de la captura, sin modificar el modo claro.

## Novedades en v12.4.0.39
- **Box de logo de marcas uniforme:** se igualó el color de fondo y el borde del contenedor del logo (`.evea-picker-thumb` / `.evea-picker-item img`) en `#555a60` (modo oscuro) y `#cbd2d9` (modo claro).

## Novedades en v12.4.0.39
- **Fondo gris oscuro más claro en el logo de marcas:** se aclaró únicamente el box del logo (`.evea-picker-thumb` / `.evea-picker-item img`) en modo oscuro (`#3a4046`) y claro (`#e2e6ea`), sin tocar la tarjeta de la marca.

## Novedades en v12.4.0.39
- **Puntos de Carga (3 iniciales + 2 por «Cargar más»):** al abrir el modal de Puntos se muestran siempre los primeros 3 puntos, y cada toque en `Cargar más` suma 2 puntos más.

## Novedades en v12.4.0.39
- **Más puntos al abrir «Puntos»:** se subió `ecoVisibleCount` inicial de 3 a 12 y el incremento de `Cargar más` a 12 puntos (tanto en el panel como en el modal).

## Novedades en v12.4.0.39
- **Botón «Cargar más» en modal de Puntos de carga:** se agregó un pie fijo en `puntosListModal` con el botón `Cargar más` conectado a `ecoLoadMoreBtn`, sincronizando su visibilidad y desplazando la lista al cargar más puntos.

## Novedades en v12.4.0.39
- **Ocultación de texto de estado en Puntos de Carga:** se ocultó `#ecoStatusText` (`Mostrando ... puntos más cercanos • Referencia inicial...`) y el subtítulo de estado del modal de puntos.

## Novedades en v12.4.0.39
- **Puntos de Carga estilo Bento en una sola pantalla:** se rediseñó `#sec-puntos` con las 4 tarjetas Bento (Modo Eco destacado a la izquierda + íconos `i`), controles compactos sin scroll y modales para **Coords**, **Puntos** cercanos e **Info**.

## Novedades en v12.4.0.39
- **Patrocinador en móvil dentro de Calculadora:** en PC se mantiene el banner completo de **Wallbox 7.4 kW**; en móvil se muestra un botón link compacto (`Patrocinador: Wallbox 7.4 kW`) directamente en la pantalla de la calculadora.

## Novedades en v12.4.0.39
- **Orden y destacado en Bento:** se movió **Enchufe** a la primera posición (izquierda) con el estilo destacado (`is-highlight`), pasando **Ahorro** al segundo lugar.

## Novedades en v12.4.0.39
- **Ícono de información (`i`) en Bento:** se cambió el ícono de las tarjetas **Ahorro**, **Vehículo** y **Vs. naftero** a `bi-info-lg` (`i`), manteniendo **Enchufe** con `+` para elegir amperaje.

## Novedades en v12.4.0.39
- **4 tarjetas Bento arriba al 100 % del ancho:** en PC/notebook quedan en **1 fila x 4 columnas** y en móvil en **2 filas x 2 columnas**, con `Vehículo y carga domiciliaria` debajo al 100 % del ancho, sin borrar nada del resto.

## Novedades en v12.4.0.39
- **Generado desde `EVEA_v12.1.4.15.zip`:** se conservó la navegación y estabilidad base sin botones extra en el encabezado, y se aplicó la calculadora Bento al 100 % del ancho en PC (1 fila x 4 columnas) y móvil (2 filas x 2 columnas) con tarjeta principal limpia.

# EVEA — Control de Carga en Batería (v12.4.0.39)

Paquete completo listo para subir a GitHub o abrir en el navegador.

## Novedades en v12.4.0.39
- Integración de la carpeta `favicon_io/` y enlaces de favicon / `site.webmanifest` en `index.html`.
- Actualización de versión del paquete a `12.4.0.39`.

## Historial anterior (v12.4.0.39)
- Etiquetas explícitas de **carga lenta / domiciliaria** y **carga rápida** en los botones de perfil de Degradación.
- Ícono Bootstrap outline (`bi-sliders`) actualizado en el botón de acceso a Balanceo.
- Paquete completo (`index.html`, `css/styles.css`, `js/app.js`, `images/asistente.jfif`, `README.md`) con estructura de carpetas intacta.
- Menú **Herramientas EVEA** (`#toolsSheetBackdrop`) vinculado al botón **Más** (`#navMoreBtn`).
- Simulador de degradación (0 a 120 meses / 10 años) detenido al final en el mes 120 con aclaración de carga lenta / domiciliaria vs. carga rápida.
- Botones secundarios removidos de Balanceo e ícono `bi-graph-down` en Degradación.
- Se incorporaron **Bootstrap Icons** (`bootstrap-icons` outline) para los íconos de navegación inferior (*Calculadora*, *Catálogo*, *Más*), cierre del menú y opciones de **Herramientas EVEA** (*Puntos de Carga*, *Asistente EVEA*, *Noticias*, *FAQ — Dudas frecuentes*, *Patrocinadores*), manteniendo la base y estética de `v9.0.1.0`.

## Estructura
- `index.html`: interfaz principal de calculadora, sincronización y catálogo con íconos outline de Bootstrap Icons.
- `css/styles.css`: estilos responsivos en modo oscuro y claro, con vista de tarjetas en tablet y móvil y botones de filtro estilizados.
- `js/app.js`: cálculo de carga/costo/autonomía, orden alfabético automático, botones de filtro con íconos y cantidades dinámicas, sincronización con Google Sheets y contador 100 % global compartido.
- `google_apps_script_counter.gs`: script listo para publicar como Web App en Google Sheets y registrar el contador global en tu hoja de Drive.
- `images/`: colocá acá `logoevea.png`, `0001.jpeg`, `0002.jpeg`, etc. para el logo y los flyers.

## Conexión del contador global a Google Sheets / Apps Script
1. Abrí tu hoja de cálculo de visitas en Google Drive y entrá a **Extensiones > Apps Script**.
2. Pegá el contenido de `google_apps_script_counter.gs` y guardá.
3. Publicá el script como **Aplicación web** (*Ejecutar como: Yo* y *Acceso: Cualquier persona*).
4. Copiá la URL `/exec` generada y pegala en `DRIVE_COUNTER_API_URL` dentro de `js/app.js`.

- Se incorporó el cargador EV animado en CSS y el flujo de conexión junto a la marca, manteniendo la base de `EVEA_v9.0.1.0.zip`.
- Sentido de cable animado del cargador hacia el logo EVEA.
- Pestaña PuntosCarga integrada con GPS, selector de vehículo y porcentaje de batería, evaluación de llegada (Llega bien / Llega justo / No llega), 3 puntos más cercanos iniciales, scroll fantasma y botón Cargar más.

- Versión 12.4.0.39 empaquetada en ZIP completo.
- Corregido bucle infinito en populateVehicleSelect() que congelaba el navegador.
- Corregidos: no cambia de auto al editar km, sincronización de barra/porcentaje de batería, botones de GPS y Buscar, y contador de visitas inmediato sin quedar en '...'.
- Reforzados controles de Batería actual (%) y botones GPS / Buscar con eventos directos y delegación en #sec-puntos.
- Contador de visitas configurado para hoja 'visitas' arrancando desde 1350 y actualizándose automáticamente.
- Contador de visitas inicializado en 1.350 en HTML y protegido con try/catch + DOMContentLoaded para nunca quedar en '...'.
- Contador de visitas mejorado con persistencia multinivel (localStorage + sessionStorage + memoria) y sincronización con la hoja 'visitas' a partir de 1350.
- Corregido SyntaxError en expresión regular de parseVisitasFromCsvText (/\r?\n/).
- Corregida expresión regular rota en parseVisitasFromCsvText que provocaba SyntaxError en app.js.
- Agregada función escapeHtml en js/app.js y resuelto bloqueo/espera del GPS en modo archivo local o sin señal.
- Ajustado incremento persistente del contador de visitas desde 1.350.
- Corregido el contador de visitas para que sume de a 1 por recarga (evitando incremento doble).
- Asistente EVEA conectado a la pestaña Dudas (gid=1657820788) con límite de 4 resultados visibles, búsqueda por temática/palabra clave y mejoras visuales.
- Asistente EVEA configurado para mostrar las últimas 4 consultas de Dudas por defecto y buscar en todo el Google Sheet (máx. 4 resultados).
- Eliminado el botón 'Consultar' del formulario del Asistente EVEA y agregado el ícono en images/asistente.jfif arriba a la derecha.
- Eliminado el badge/label del encabezado del Asistente EVEA y quitado el borde alrededor de images/asistente.jfif.
- Eliminados operadores (?.) y (??) y corregidas secuencias de escape en js/app.js (v12.4.0.39).
- Corregido bloque condicional huérfano en renderDudasCards() de js/app.js que provocaba SyntaxError: Unexpected token '?' (v12.4.0.39).
- Noticias EVEA cargadas desde pestaña news del Google Sheet (últimas 6 ordenadas de la última hacia atrás) en formato acordeón desplegable con reproducción de reel.
- Vinculadas las URLs reales de reels e imágenes de la pestaña news del Google Sheet y fallback actualizado con las últimas 6 noticias.
- Reproducción del reel en el mismo lugar al tocar play (embed de Instagram cuando aplica) conservando el botón 'Ver reel'.
- Mostrado directamente el embed del reel de Instagram cuando la noticia tiene enlace de reel (sin mostrar el avatar como previo).
- Eliminado el botón/ítem 'FAQ — Dudas frecuentes' del menú de herramientas ya que las dudas están integradas en el Asistente EVEA.
- Cambiado el texto del ítem de patrocinadores en el menú para que diga únicamente 'Sponsors EVEA'.
- Sección 'Patrocinadores' actualizada dejando únicamente el título 'Patrocinadores' y cargando dinámicamente desde la pestaña 'flyer' del Google Sheet solo las imágenes (`img`) con su enlace clicable (`url`), sin mostrar textos ni títulos.
- Fondo configurado con sprite pequeño repetido usando images/spriteclaro.png en tema claro y images/spriteoscuro.png en tema oscuro.
- Ajustado --background en modo oscuro a gris oscuro (#141416) para probar el contraste con el sprite.
- Oscurecido el fondo del modo oscuro a #171717 y ajustada la opacidad del sprite oscuro para lograr un gris bien oscuro.
- Oscurecido aún más el fondo en modo oscuro (#0c0c0d) y aplicado mix-blend-mode: multiply con menor opacidad (0.12) sobre el sprite oscuro para evitar el tono gris claro.
- Configurado --background en modo oscuro a #1e1e1e.
- Corregida la proporción del sprite en modo claro (background-size: auto 24px) y reducida la opacidad a 0.07 para que apenas se note.
- Aumentada ligeramente la opacidad del sprite en modo claro de 0.07 a 0.14 manteniendo proporciones.
- Reducida la opacidad del sprite en modo claro a 0.03 para que quede muy sutil y apenas se note.
- Iconos de tema claro/oscuro pasados a Bootstrap Icons outline (bi-sun / bi-moon) y agregado botón 'Recargar catálogo' al lado con icono bi-arrow-clockwise para refrescar todas las hojas sin alterar el contador de visitas.
- Agregado el Arcfox Kaola S (BEV, 58,8 kWh LFP CATL, 500 km CLTC, 120 kW / 163 CV, 240 Nm, carga DC 30-80% en ~26 min) con fallback de imagen en 'images/citycar.png'.
- Corregido el flujo de recarga y recálculo completo al presionar 'Recargar catálogo' o recargar la página (F5), actualizando selectores, chips, tarjetas, comparador eco y cálculos sin alterar el contador de visitas.
- Configurada la lectura de vehículos siempre desde la pestaña 'Untitled' (`sheet=Untitled`) con respaldo a `gid=2079314614`.
- Ordenamiento del catálogo configurado alfabéticamente (A-Z) pero comenzando siempre por 'Aion UT'.
- Ajustado el criterio para que 'GAC Aion UT Premium' (y cualquier variante 'Aion UT') siempre quede primero, seguido del resto en orden alfabético.
- Corregida caché de assets en index.html (?v=12.4.0.39), limpieza de Service Worker/CacheStorage y modo forzado sin caché en loadVehiclesFromGoogleSheet(true) para que F5 y 'Recargar catálogo' actualicen y recalculen todo.
- Corregida la lectura de la pestaña 'Untitled' comparando respuestas JSON y CSV de Google Sheets y combinando todos los vehículos sin perder filas (41 modelos en planilla).
- Agregado soporte JSONP (`fetchSheetGvizJsonp` / `fetchSheetTextSmart`) para evitar bloqueos CORS cuando se abre la app desde origen `null` (`file://`) o entorno local.
- Agregado el Forthing V9 (PHEV, 50 kWh, 160 km de autonomía eléctrica, 31,25 kWh/100 km) con imagen por defecto 'images/citycar.png'.
- Revertidos los cambios de la versión 9.0.1.44 (eliminado Forthing V9).
- Corregida la carga y recarga de 'Dudas' y búsqueda global en el Asistente EVEA usando `fetchSheetTextSmart` (JSONP en `file://`/origen `null`) y `loadDudasFromGoogleSheet(true)`.
- Corregido el mapeo de columnas en `parseDudasFromGvizText` (id / pregunta / respuesta) para que las tarjetas del Asistente EVEA muestren arriba la temática en mayúsculas, al medio la pregunta y abajo la respuesta como en la primera captura.
- Agregado botón flotante para ir arriba (`#scrollToTopBtn`) y modal/lightbox centrado al hacer clic en una imagen mostrando el nombre del modelo debajo.
- Invertido el sentido de animación del flujo de carga para que el puesto de carga alimente hacia el logo EVEA.
- Agregados botones para leer facturas de la EPE en PDF y foto/OCR aplicándose directamente a la tarifa de la calculadora.
- Mejorado lector de facturas EPE: soporte para PDF con texto, PDF escaneado vía renderizado canvas + OCR, formato de importes con asteriscos de la EPE y selección rápida entre Total/kWh, promedio de tramos y último tramo.
- Refinado OCR y extracción de Consumo (kWh) e Importe Total ($) en boletas escaneadas o fotos de EPE con preprocesamiento de contraste y visualización explícita de consumo y total.
- Lector de facturas EPE simplificado para mostrar y aplicar únicamente Total factura / kWh.
- Corregida la lectura del contador de visitas desde la columna 'visitas' de la pestaña 'visitas' (gid=561255157) y depurado valores cacheados inválidos.
- Agregado soporte explícito de gid=561255157 en candidatos de lectura de la pestaña 'visitas' y diagnóstico window.__eveaVisitDebug.
- Agregado envío de pulso de actualización al endpoint del contador y sincronización de contador en web.
- Sincronización de incremento de visitas por GET y POST hacia el endpoint de Google Apps Script.
- Lectura de respuesta global desde Apps Script y avance consistente entre dispositivos sin volver a 1350.
- Agregado contador global compartido entre dispositivos y lectura opcional de visitas.txt.
- Vinculado el contador de visitas a EVEA Contador de Visitas DB (pestaña Visitas, gid=977510425) en la versión actual.
- Auditoría SAST y mejoras de seguridad: sanitización de URLs dinámicas, escape HTML en tarjetas de catálogo y cabeceras/meta base.
- Título de la calculadora en una sola línea en escritorio/tablet y animación scramble de 2 segundos en el contador de visitas.
- Corrección de incremento único (+1 por carga sin duplicar) y duración de scramble ajustada a 1 segundo (1000 ms).
- Contador inicia en 0 (sin mostrar 1.350), scramble de 1s hacia el valor final (+1 exacto) y ancho fijo en cabecera para evitar saltos de layout.
- Corregido salto de a 2 en el contador de visitas para sumar estrictamente +1 por recarga.
- Contador global centralizado compartido entre todos los dispositivos con incremento único y scramble de 1s desde 0.
- Sincronización directa y global con la pestaña gid=484780070 de EVEA Contador de Visitas DB sin valores locales divergentes entre dispositivos.
- Actualizada la carga y normalización de URLs de imágenes en la pestaña flyer (gid=1317618807) con soporte para enlaces de Google Drive, rutas locales y URLs directas.
- Eliminada declaración duplicada de FLYER_SHEET_GID que provocaba SyntaxError al cargar js/app.js.
- Corregido escape de comillas en onErrAttr dentro de renderEveaFlyersGrid (eliminando SyntaxError: Unexpected number).
- Detección y renderizado automático de enlaces clicables y saltos de línea en las tarjetas y respuestas del asistente de Dudas.
- Agregada opción 'Balanceo y Degradación' en Herramientas EVEA con simulador BMS de celdas grandes, modal informativo con iconos Bootstrap y enlace directo desde Dudas (#sec-balanceo).
- Quitadas las dos tarjetas inferiores, agregado botón persistente de Balanceo y modal de Degradación con los 5 perfiles de carga y acceso bidireccional a Balanceo.
- Agregado gráfico lineal (line chart) de degradación mes a mes hasta 10 años (120 meses) con animación progresiva desde 100 % al tocar cada perfil.
- Agregados accesos con ícono de info en Balanceo y reproducción continua ('EN VIVO') del line chart mes a mes de degradación.
- Convertidas Degradación e información BMS a secciones completas (<section class='sub-section'>) y corregido el cierre sintáctico en js/app.js.
