# Top9 Instagram 2026

Copia de la versión de producción publicada el 20 de diciembre de 2026. No contiene credenciales, fotos ni exportaciones de usuarios.
<img width="1087" height="918" alt="imagen" src="https://github.com/user-attachments/assets/edf2f1fe-5455-4549-a77a-e34de0979a2c" />

## Como Instalar

1. Desde este directorio, con Node.js 22 o superior, ejecuta `node build.mjs` y `node --test`. Las pruebas usan datos simulados sin consumir crédito.
2. En Cloudflare Workers, crea un Worker de módulos y sustituye su código por el contenido completo de `top9-cloud.mjs`. También puedes usar `npx wrangler deploy` tras autenticarte en tu propia cuenta.
3. En los ajustes del Worker añade APIFY_TOKEN como secreto solo de producción. En Apify limita la clave a lectura y ejecución de Instagram Post Scraper, en modo restringido con acceso a los almacenamientos predeterminados de sus propias ejecuciones. La clave original caduca el 21 de marzo de 2027. Nunca la guardes en el repositorio.
4. Verifica el dominio HTTPS y mantén desactivados los registros de invocaciones. Comprueba el plan gratuito y los límites antes de activar el servicio. Una ejecución puede consumir hasta 301 resultados. La caché y el límite temporal por IP no garantizan un tope global.

## Mantenimiento

Edita index.html para la interfaz, top9.mjs para la selección y cloud.txt para el servidor. Vuelve a compilar antes de desplegar. El archivo top9-cloud.mjs reúne los tres componentes. La configuración de cuenta, las credenciales y los dominios se gestionan por separado.

Se incluyen solo publicaciones de 2026 según Europe/Madrid. Se omiten los recuentos desconocidos y se informa de cuántos faltan. Se requieren nueve publicaciones válidas. A igualdad de likes aparece primero la más antigua. La descarga cuadrada mide 1080 × 1080 y la vertical 1080 × 1920.
