# Anuncios — videos desde Google Drive

Página que lee los videos de una carpeta de Google Drive y los reproduce uno tras otro, en bucle.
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

## Uso
- Los videos se reproducen en orden alfabético por nombre (renómbralos `01 ...`, `02 ...` para elegir el orden).
- Empiezan **sin sonido** (los navegadores no permiten reproducir automáticamente con sonido); pulsa 🔇 para activarlo.
- **⛶ Pantalla completa** muestra solo el video. También puedes abrir `.../anuncios/?pantalla=1`.
- Flechas ← → del teclado: video anterior / siguiente.
- La página revisa la carpeta cada 5 minutos (configurable en `config.js`), o pulsa **⟳ Actualizar**.

## Notas
- Después de subir un video, Drive puede tardar unos minutos en procesarlo.
- Si un video no se puede reproducir directo, la página usa el reproductor de Drive; en ese caso no pasa solo al siguiente.
