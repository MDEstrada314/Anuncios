// ============================================================
//  CONFIGURACIÓN — cambia solo estos valores
// ============================================================
window.CONFIG = {
  // Clave de API de Google Cloud (ver README.md, paso 2)
  API_KEY: "AIzaSyCQ5ToVcvx3VtZxgBvFFJkAnWtloXFTdhA",

  // ID de la carpeta de Drive. Es la parte final del enlace de la carpeta:
  // https://drive.google.com/drive/folders/ESTE_ES_EL_ID
  FOLDER_ID: "1du0o1zk7O2r5f0SJcFo9pKTueSn6825h",
  // Título que se muestra en la página
  TITULO: "Anuncios",

  // Carpetas especiales que solo se muestran el ÚLTIMO día X de cada mes.
  // Sus videos se suman a los de ese día.
  ESPECIALES: [
    { carpeta: "santaCena", ultimo: "jueves" },
  ],

  // Máximo de megas de video que se pre-descargan en memoria mientras la página está abierta
  // (no usa el disco; al cerrar la página se borra todo). 600 MB ≈ 4 videos de 150 MB.
  MEMORIA_MB: 600,

  // Cada cuántos minutos se revisa si hay videos nuevos en la carpeta
  REFRESCAR_MINUTOS: 5,
};
