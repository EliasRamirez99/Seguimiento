# Seguimiento y Control

App web para instrumentar el **contralor de supervisión** del taller: puntos de control con su frecuencia, registro periódico (Cumple / Parcial / No cumple), tablero con semáforo y tendencia, acciones correctivas y una matriz de evolución para exponer **qué se repite** control tras control.

- **Ver**: público (cualquiera con el link).
- **Cargar / editar**: solo con sesión iniciada.

---

## 1. Arquitectura (igual que la app de Estacionarios)

Es una app web de **un solo archivo** (`index.html`), en **JavaScript puro** (sin React, sin frameworks, **sin paso de build / sin npm**). Se apoya en 3 piezas:

- **GitHub Pages** → hostea y sirve la página (URL pública gratis).
- **GitHub (repo)** → control de versiones del código.
- **Firebase (de Google)** → base de datos compartida en la nube (Firestore) + login (Auth).

Las librerías de Firebase se cargan por **CDN** (`<script src="https://www.gstatic.com/firebasejs/...">`), no se instala nada.

### Archivos del repo

| Archivo | Para qué |
|---|---|
| `index.html` | La app completa (HTML + CSS + JS). |
| `firebase-config.js` | **Lo editás vos** con los datos de tu proyecto Firebase. |
| `firestore.rules` | Reglas de seguridad para pegar en la consola de Firebase. |
| `CHANGELOG.md` | Historial de versiones. |
| `.gitignore` | Archivos que no se suben. |
| `README.md` | Este archivo. |

---

## 2. Datos (Firestore)

A diferencia de Estacionarios (que usa un `equipos.json` fijo), acá **los puntos de control se editan desde la app** (se agregan y sacan seguido), así que viven en Firestore, no en un `.json`. Tres colecciones:

- **`puntos`** → el catálogo de qué se controla. Campos: `grupo`, `nombre`, `frecuencia`, `peso`, `responsable`, `activo`, `orden`.
- **`controles`** → un documento por control registrado. Campos: `fecha`, `evaluaciones` (por punto), `observaciones`, `parciales` (% de cada "Parcial"), `creado`.
- **`acciones`** → acciones correctivas. Campos: `fecha`, `grupo`, `ubicacion`, `hallazgo`, `accion`, `responsable`, `fechaCompromiso`, `estado`, `fechaCierre`.

La app usa `onSnapshot`, así que los cambios de un usuario **aparecen en vivo** en la pantalla de los demás.

La primera vez, con sesión iniciada, en la pestaña **Puntos de control** vas a ver el botón **"Cargar los 27 puntos iniciales"**: lo apretás una sola vez y queda el catálogo base (A·Rendimiento, B·Talleres, C·Depósitos, D·Camionetas, E·Playa). Después lo editás como quieras.

---

## 3. Puesta en marcha (una sola vez)

### Paso A — Crear el proyecto de Firebase
1. Entrá a <https://console.firebase.google.com> con tu cuenta de Google y creá un proyecto (podés desactivar Google Analytics).
2. En el proyecto: **Compilación → Authentication → Comenzar → Sign-in method → Email/Password → Activar**.
3. En **Authentication → Users → Agregar usuario**: creá un usuario (email + contraseña) para cada persona que vaya a cargar datos (vos, Gustavo, etc.).
4. **Compilación → Firestore Database → Crear base de datos** (modo producción, la región que quieras).
5. En **Firestore → Reglas**: borrá lo que haya y pegá el contenido de `firestore.rules` de este repo. **Publicar**.

### Paso B — Pegar la config en la app
1. En Firebase: **⚙ Configuración del proyecto → Tus apps → ícono Web (`</>`)** → registrá una app web (poné un apodo, no hace falta Hosting).
2. Te muestra un objeto `firebaseConfig = { apiKey: ..., ... }`. Copiá esos valores.
3. Abrí `firebase-config.js` y reemplazá los `PEGAR_...` por los tuyos. Guardá.

### Paso C — Subir a GitHub + activar Pages
1. Creá un repo en GitHub (ej. `Seguimiento-Control`) y subí todos los archivos de esta carpeta a la rama `main`.
2. En el repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)` → Save**.
3. En 1–2 minutos queda publicado en `https://TUUSUARIO.github.io/Seguimiento-Control/`. Cada `git push` a `main` actualiza la web.

### Paso D — Autorizar el dominio de Pages en Firebase (¡no te lo saltees!)
El login de Firebase solo funciona en dominios autorizados. En **Authentication → Settings → Authorized domains → Add domain** agregá `TUUSUARIO.github.io`. (`localhost` ya viene autorizado para probar en tu PC.)

Listo: abrís la URL, iniciás sesión, cargás los 27 puntos y empezás a registrar controles.

---

## 4. Uso diario

- **Registrar control**: pestaña *Nuevo control* → tocá un sector → marcá cada punto → *Guardar control*.
- **Exponer el sábado**: pestaña *Tablero* (cumplimiento general + por sector + "puntos que se repiten") y *Evolución* (la matriz).
- **Acciones**: lo que hay que corregir, con responsable y fecha; se pueden crear desde un hallazgo (*Evolución → Ver → Crear acción*).
- **Respaldo**: el botón de arriba a la derecha copia todos los datos a JSON, por las dudas.

---

## 5. Aclaraciones honestas

- Este esquema sirve para apps livianas (listados, seguimiento, formularios, dashboards). El plan gratis de Firestore aguanta de sobra este volumen.
- La `apiKey` de Firebase **va en el frontend y no es secreta**; la seguridad la dan las reglas de Firestore, no esconder la clave.
- Con las reglas de este repo, **cualquier usuario con sesión puede editar todo**. Es el modelo de confianza del equipo (como Estacionarios). Si en el futuro querés permisos más finos (roles, que algunos solo vean), se puede, pero requiere reglas más elaboradas.
- Los datos **no** se migran solos desde la versión anterior (la del artifact de Claude): esta usa su propia base. Arrancás cargando los 27 puntos con el botón.
