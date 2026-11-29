# Arquitectura — Emojis Management

## Actual
React + TypeScript / Vite. `src/main.tsx` contiene la interfaz y estado; `src/core.mjs` contiene operaciones de venta y transferencia; `src/style.css` contiene estilos. Persistencia localStorage. Las pruebas Node cubren ventas, stock e idempotencia de venta, y transferencias. GitHub Pages sirve archivos estáticos.

## Objetivo SaaS (pendiente)
React PWA, Supabase PostgreSQL/Auth/RLS/Realtime, Cloudflare Pages/Workers e IndexedDB. Separación por empresa y sede; permisos de dirección, administración, caja, producción y logística. Operaciones críticas transaccionales y auditadas. Sincronización híbrida con cola local, idempotencia y gestión de conflictos. Integraciones de pago y facturación sujetas a proveedores y validación.

## Flujos previstos
Venta → movimientos de insumos → ingresos → puntos. Pedido QR/web → preparación → entrega → pago. Producción central/local → lote → inventario. Transferencia → despacho → tránsito → recepción. Estos flujos completos aún no están implementados.
