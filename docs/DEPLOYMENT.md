# Despliegue de la demostración

## GitHub Pages
En Settings → Pages, elegir GitHub Actions como Source. El flujo `.github/workflows/pages.yml` se activa con cambios en main o manualmente desde Actions. Instala dependencias, ejecuta pruebas y compilación, publica dist. Vite usa rutas relativas.

URL prevista: https://lukarissas.github.io/LK-EMOJIS-SISTEMA/

Verificar el resultado en Actions y abrir la página. Un commit no garantiza un despliegue exitoso. Si falla, revisar los logs de build/deploy.

## Cloudflare (alternativa prevista)
Build: npm run build. Directorio: dist. Configuración en wrangler.toml. No se ha confirmado conexión ni despliegue en Cloudflare.

## Seguridad
Solo datos ficticios. GitHub Pages es una publicación estática pública, sin control de acceso a la aplicación. No usar credenciales ni información de clientes reales.
