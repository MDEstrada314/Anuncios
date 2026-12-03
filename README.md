# Anuncios — videos desde Google Drive

Página que lee los videos de una carpeta de Google Drive y los reproduce uno tras otro; al terminar el último se detiene (y sale de pantalla completa).
Para agregar o quitar videos, solo hay que subirlos o borrarlos en la carpeta de Drive.

## 1. Preparar la carpeta de Drive
1. En Google Drive, crea una carpeta (por ejemplo `Anuncios`) y sube tus videos (MP4 es lo más compatible).
2. Clic derecho en la carpeta → **Compartir** → en "Acceso general" elige **Cualquier persona con el enlace** → *Lector*.
3. Copia el enlace. El **ID de la carpeta** es lo que va después de `/folders/`:
   `https://drive.google.com/drive/folders/`**`1AbCdEfGhIjKlMnOp`**

## 2. Crear la API key (gratis)
1. Entra a https://console.cloud.google.com/ y crea un proyecto nuevo.
2. Menú → **APIs y servicios → Biblioteca** → busca **Google Drive API** → **Habilitar**.
3. **APIs y servicios → Credenciales → Crear credenciales → Clave de API**. Copia la clave.
4. (Recomendado) Edita la clave y restríngela:
   - *Restricciones de aplicación*: **Sitios web (HTTP referrers)** → agrega `https://TU-USUARIO.github.io/*`
     (y `http://localhost/*` si quieres probar en tu PC).
   - *Restricciones de API*: solo **Google Drive API**.

   La clave queda visible en la página publicada; con estas restricciones nadie más puede usarla desde otro sitio.

## 3. Configurar
Abre `config.js` y pega la **API_KEY** y el **FOLDER_ID**.

## 4. Publicar en GitHub Pages
1. Crea un repositorio en GitHub (por ejemplo `anuncios`) y sube `index.html`, `config.js` y este README.
2. En el repositorio: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)`** → Save.
3. En un minuto la página estará en `https://TU-USUARIO.github.io/anuncios/`.

## Anuncios por día
Dentro de la carpeta principal crea subcarpetas con el nombre del día (`Lunes`, `Martes`, `Miércoles`...):
```
Anuncios/                 (carpeta principal, la del FOLDER_ID)
├── Martes/               → solo los martes
├── Jueves/               → solo los jueves
├── Martes y Jueves/      → martes y jueves (vale cualquier nombre que contenga el día)
└── video.mp4             → videos sueltos aquí: TODOS los días
```
- No importan mayúsculas ni tildes (`miercoles` = `Miércoles`).
- Se usa el día del dispositivo que abre la página.
- Para probar otro día: `https://.../Anuncios/?dia=jueves`

### Carpetas especiales (último jueves del mes)
La carpeta `santaCena` (dentro de la carpeta principal) solo se muestra el **último jueves de cada mes**,
y sus videos se suman a los de la carpeta `Jueves`. Se configura en `config.js` → `ESPECIALES`.
Para probar una fecha concreta: `https://.../Anuncios/?fecha=2026-12-31`

## Uso
- Los videos se reproducen en orden alfabético por nombre (renómbralos `01 ...`, `02 ...` para elegir el orden).
- Empiezan **sin sonido** (los navegadores no permiten reproducir automáticamente con sonido); pulsa 🔇 para activarlo.
- **⛶ Pantalla completa** muestra solo el video. También puedes abrir `.../anuncios/?pantalla=1`.
- Flechas ← → del teclado: video anterior / siguiente.
- La página revisa la carpeta cada 5 minutos (configurable en `config.js`), o pulsa **⟳ Actualizar**.

## Notas
- Después de subir un video, Drive puede tardar unos minutos en procesarlo.
- Si Drive corta un video, la página reintenta desde el mismo segundo; si falla varias veces usa el reproductor
  de Drive (en ese caso no pasa solo al siguiente).
- Mientras la página está abierta, los próximos videos se pre-descargan en memoria (máximo `MEMORIA_MB` en
  `config.js`, 600 MB por defecto). No se guarda nada en el disco: al cerrar la página se borra.
