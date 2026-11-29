# Emojis Management
**Powered by Lukaris · LK EMOJIS SYSTEM · v0.1.2**

Plataforma experimental de gestión multisede orientada a establecimientos de granizados, bebidas y coctelería. Integra operaciones comerciales, inventario, producción y experiencia del cliente en una interfaz centralizada.

> Prototipo de demostración independiente. No representa una implementación contratada ni una integración oficial con Emojis Cocktail. Todos los registros iniciales son ficticios.

## Demostración
[GitHub Pages](https://lukarissas.github.io/LK-EMOJIS-SISTEMA/) (sujeto a compilación y despliegue exitosos).

## Módulos
| Módulo | Alcance actual |
|---|---|
| Central | Indicadores y comparación de sedes |
| POS | Catálogo visual de 14 sabores, filtros, carrito y descuento de insumos por receta |
| Inventory | Existencias, entradas y consulta de recetas |
| Production | Registro simplificado de lotes de base |
| Supply | Proveedores y transferencias inmediatas |
| Order | Pedidos manuales y seguimiento de estados |
| Club | Registro de clientes y acumulación de puntos |
| People | Personal, cargos y turnos |
| Finance | Ingresos, gastos y saldo parcial |
| Intelligence | Alertas por reglas y ticket promedio |

Configuración transversal: nombre comercial, color y creación de sedes. Interfaz adaptable con modo claro y oscuro.

## Instalación
Requisitos: Node.js 22 y npm.
```bash
npm install
npm run dev
npm test
npm run build
npm run preview
```

## Tecnología
React, TypeScript, Vite, CSS y localStorage. GitHub Actions prepara la publicación estática. Supabase y Cloudflare son opciones previstas para la arquitectura SaaS.

## Documentación
- [Arquitectura](docs/ARCHITECTURE.md)
- [Hoja de ruta](docs/ROADMAP.md)
- [Despliegue](docs/DEPLOYMENT.md)
- [Historial de cambios](docs/CHANGELOG.md)
- [Backend previsto](supabase/README.md)
- [Seguridad](SECURITY.md)

## Limitaciones
Sin autenticación, aislamiento real entre empresas, sincronización, pagos, facturación, caja fiscal ni integración con sistemas externos. Los pedidos no se convierten automáticamente en ventas. La producción no consume materias primas y las transferencias no tienen recepción separada. Los datos se guardan únicamente en el navegador. No usar datos personales, financieros ni comerciales reales. La compilación y el despliegue deben verificarse en Actions.

## Identidad
Emojis Management es el nombre de trabajo de esta demostración. El núcleo tecnológico es desarrollado por Lukaris. La publicación del código no constituye por sí sola una licencia de reutilización ni una autorización de uso de marcas de terceros.

## Referencia comercial pública
Fuente: https://emojiscocktail.com/ y https://emojiscocktail.com/terminos-y-condiciones/. Categorías verificadas: Granizados, Micheladas, Cervezas, Bebidas y Shots. Pedidos web gestionados por WhatsApp. Los 18 productos, precios, recetas, existencias y sedes del prototipo son ficticios; no se verificó un directorio oficial de sedes. No se incorpora material gráfico del sitio sin autorización.
