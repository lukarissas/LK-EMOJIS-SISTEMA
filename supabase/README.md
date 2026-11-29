# Backend previsto — Emojis Management

No existe conexión activa ni migraciones aplicadas en esta versión.

## Modelo propuesto
Empresas, membresías, sedes, productos, recetas versionadas, existencias, movimientos, ventas, pedidos, pagos, puntos, lotes, transferencias y auditoría.

## Requisitos antes de integrar
- Auth y políticas RLS por empresa, sede y rol.
- Transacciones atómicas para ventas, inventario y fidelización.
- Identificadores idempotentes y resolución de conflictos de sincronización.
- Pruebas de aislamiento, permisos y consistencia.
- Variables de entorno documentadas; claves privilegiadas exclusivamente en servidor.

No almacenar credenciales en este repositorio público. No usar datos reales hasta validar seguridad.
