# EVEA — Control de Carga en Batería (v6.0)

Paquete completo listo para subir a GitHub o abrir en el navegador.

## Estructura
- `index.html`: interfaz principal de calculadora, sincronización y catálogo.
- `css/styles.css`: estilos responsivos en modo oscuro y claro, con vista de tarjetas en tablet y móvil y botones de filtro estilizados.
- `js/app.js`: cálculo de carga/costo/autonomía, orden alfabético automático, botones de filtro con íconos y cantidades dinámicas, sincronización con Google Sheets y contador 100 % global compartido.
- `google_apps_script_counter.gs`: script listo para publicar como Web App en Google Sheets y registrar el contador global en tu hoja de Drive.
- `images/`: colocá acá `0001.jpeg`, `0002.jpeg`, etc. para los flyers.

## Conexión del contador global a Google Sheets / Apps Script
1. Abrí tu hoja de cálculo de visitas en Google Drive y entrá a **Extensiones > Apps Script**.
2. Pegá el contenido de `google_apps_script_counter.gs` y guardá.
3. Publicá el script como **Aplicación web** (*Ejecutar como: Yo* y *Acceso: Cualquier persona*).
4. Copiá la URL `/exec` generada y pegala en `DRIVE_COUNTER_API_URL` dentro de `js/app.js`.
