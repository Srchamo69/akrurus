# Akrurus — Galaxy Browser

Akrurus es una interfaz web estática construida con HTML, CSS y JavaScript. Está preparada para publicarse gratis en Netlify desde un repositorio de GitHub.

## Funciones de esta primera versión

- Página principal con estética espacial.
- Búsqueda web mediante Google.
- Accesos rápidos a Google, TikTok, YouTube y Wikipedia.
- Vista integrada mediante iframe.
- Barra de direcciones, recarga, atrás, adelante y apertura externa.
- La aplicación conserva la ruta superior `/akrurus/home` mientras navega dentro del iframe.

## Publicación gratuita con GitHub y Netlify

1. Crea un repositorio público o privado llamado `akrurus` en GitHub.
2. Sube todos los archivos y carpetas de este proyecto, conservando la estructura.
3. Crea una cuenta gratuita en Netlify y elige **Add new project → Import an existing project**.
4. Conecta GitHub y selecciona el repositorio `akrurus`.
5. Configura el directorio de publicación como `.`. No se necesita comando de build.
6. Pulsa **Deploy**. Netlify asignará una dirección gratuita `*.netlify.app`.

## Límites importantes

Esta versión no es un proxy y no oculta la actividad de red. La dirección superior permanece en `/akrurus/home`, pero el sitio visitado sigue recibiendo solicitudes desde el navegador y puede guardar datos conforme a sus propias políticas.

Muchos sitios, incluidos algunos servicios grandes, envían encabezados que impiden mostrarlos dentro de iframes. En esos casos, utiliza el botón ↗ para abrir el sitio en una pestaña nueva. No se intenta eludir esas restricciones.

Google Fonts se carga desde un servicio externo; si no está disponible, se usarán fuentes del sistema. No hay APIs de pago, bases de datos ni servidores propios.
