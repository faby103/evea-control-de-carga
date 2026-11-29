# EVEA — Control de Carga en Batería

Aplicación web interactiva (HTML/CSS/JS en un único archivo) con guía práctica de carga doméstica y calculadora de energía, costo y tiempo para vehículos **100% eléctricos (BEV)** e **híbridos enchufables (PHEV)** en Argentina.

## Características principales

* **Selección de amperaje y seguridad en carga doméstica:** Recomendaciones para ajustar la corriente del cargador (32 A, 24 A, 20 A, 16 A, 12 A o 10 A) según la instalación, los límites del vehículo y el cuidado habitual de batería (objetivo 80 % en uso diario y cargas al 100 % cuando corresponda).
* **Criterio por temperatura ambiente:** Sugerencia de amperaje según rangos térmicos (`< 25 °C`, `25 °C a 32 °C` y `> 32 °C`) y nota sobre la limitación de potencia efectiva entre cargador, cargador de a bordo (AC) y tope real de batería.
* **Calculadora de carga (red 220 V):** Calcula consumo tomado de la red (con ~10 % de pérdida de conversión), costo estimado según precio por kWh y tiempo aproximado entre `% Inicial` y `% Deseado`.
* **Catálogo sincronizado + respaldo local:** Consulta datos desde Google Sheets (`gviz/tq`) con caché en `localStorage`, respaldo local integrado (**48 vehículos: 22 BEV y 26 PHEV**), filtros por tipo (`Todos`, `BEV`, `PHEV`) y búsqueda por palabra clave.
* **Contador de visitas:** Registro local y soporte para contador remoto (Google Apps Script / respaldo público).

## Estructura del proyecto

* `index.html`: Aplicación completa en un solo archivo (estilos, interfaz y lógica JavaScript).
* `README.md`: Documentación del repositorio.

## Publicación en GitHub Pages

1. Asegurate de que el archivo principal en la raíz del repositorio se llame `index.html`.
2. Subí `index.html` y `README.md` a la rama `main`.
3. En GitHub, entrá a **Settings > Pages**.
4. En **Build and deployment > Source**, seleccioná **Deploy from a branch**, elegí la rama `main` y la carpeta `/ (root)`, y guardá.

## Canal y contacto

* Instagram: [@evea.movilidad](https://www.instagram.com/evea.movilidad?jplx=c25yMXBlNjEyZW53)
