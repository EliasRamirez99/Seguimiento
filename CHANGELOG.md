# Changelog

Todas las versiones notables de **Seguimiento y Control**.

## [1.0.0] - 2026-12-29
Primera versión abierta (GitHub Pages + Firebase).

### Agregado
- App web de un solo archivo (`index.html`), JavaScript puro, sin build.
- Base de datos compartida en la nube con **Firebase Firestore** (colecciones `puntos`, `controles`, `acciones`).
- **Login** con Firebase Auth (email/contraseña): ver es público, cargar/editar requiere sesión.
- **Tablero** con medidor de cumplimiento general, cumplimiento por sector (semáforo + tendencia) y sección **"Puntos que se repiten"** (reincidencias).
- **Nuevo control**: tarjetas por sector que abren una ventana con sus puntos; marca Cumple / Parcial (con barra de %) / No cumple / N/A; cálculo en vivo.
- **Puntos de control**: alta/baja/edición, frecuencia (semanal, quincenal, mensual, trimestral), peso y responsable. Botón para cargar los **27 puntos iniciales**.
- **Acciones correctivas**: con responsable, fecha compromiso y estado; se pueden crear desde un hallazgo del control.
- **Evolución**: matriz de cada punto a lo largo de los controles, con columna de "Fallos".
- Botón **Respaldo** (copia todos los datos a JSON).
