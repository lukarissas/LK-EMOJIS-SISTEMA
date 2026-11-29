# LK EMOJIS SYSTEM v0.1.0
Prototipo local React + TypeScript. Node 22 recomendado.

## Inicio
npm install
npm run dev

## Verificación
npm test
npm run build

Cloudflare Pages: build `npm run build`, salida `dist`. No desplegar con datos reales: no hay autenticación ni backend. Datos ficticios, almacenamiento localStorage por navegador, sin sincronización. No hay PWA offline garantizada. Pedidos no se convierten automáticamente en ventas. Producción demo suma base sin consumir materias primas. Transferencias inmediatas sin recepción. POS registra ventas demo sin pagos, caja ni facturación. No hay panel Lukaris Admin ni aislamiento multiempresa real. Configuración de marca y sedes local.

## Próximos pasos para Valentina
Auditar compilación e interfaz; implementar Supabase Auth, RLS multiempresa, transacciones, recetas versionadas, pedidos integrados, caja, IndexedDB y sincronización, PWA, pruebas de navegador, integración de proveedores y piloto. No usar datos reales antes de validar seguridad.
