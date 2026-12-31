# Akrurus v2 — Galaxy Browser

Sitio estático (HTML/CSS/JavaScript), sin backend, base de datos, APIs de pago ni dependencias de compilación.

## Publicar en Netlify desde GitHub

- Sube el contenido de este proyecto a la raíz del repositorio.
- En Netlify usa la rama `main`.
- Build command: vacío.
- Publish directory: `.`.
- No necesita Functions ni variables de entorno.

## Funciones

- Hasta 8 pestañas internas.
- Solo un iframe activo a la vez para limitar memoria y CPU.
- Búsquedas enviadas a Google.
- Accesos rápidos y barra de direcciones.
- Atrás/adelante dentro del historial temporal de cada pestaña.
- Estado de pestañas solo en memoria: al recargar o cerrar la página se pierde.
- La ruta principal permanece en `/akrurus/home`.

## Límites

Es una interfaz de navegación basada en iframe, no un navegador independiente ni un proxy. Algunos sitios bloquean la inserción en iframes; usa el botón de abrir externamente. La dirección de la aplicación no oculta solicitudes de red ni registros de la red escolar o de los sitios visitados.
