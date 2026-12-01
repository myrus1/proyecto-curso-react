# TalentoShop — Frontend

Aplicación de e-commerce del curso de Front-End JS, conectada a la API REST del
proyecto final de Back-End Java.

## Stack

- React 19 + Vite 8 + React Router 7
- CSS global con tokens de diseño (sin librerías extra)
- Fetch API para consumir el backend

## Requisitos

- Node.js 20.19+ (o 22.12+)
- Backend corriendo en `http://localhost:8080` (ver `../backend/README.md`)

## Puesta en marcha

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`. En desarrollo, Vite redirige las
llamadas `/api/...` al backend local mediante un proxy, así que no hace falta
configurar CORS.

Para apuntar a otra API, copiá `.env.example` a `.env` y ajustá:

```bash
VITE_API_URL=http://localhost:8080
```

## Funcionalidades

| Sección | Qué incluye |
| --- | --- |
| Inicio | Hero, usuario activo y menú principal de 7 opciones |
| Productos | Listado desde la API, búsqueda por nombre o ID y filtro por categoría |
| Detalle | Producto individual, stock disponible y selector de cantidad |
| Categorías | Categorías derivadas de los productos, con conteo y stock |
| Carrito | Cantidades limitadas por stock, total y creación real del pedido |
| Pedidos | Historial del usuario activo con estado, fecha, ítems y total |
| Administración | ABM de productos, cambio de estado de pedidos y reporte de stock bajo (≤ 5) |
| Usuario | Cambio del `userId` activo, guardado en `localStorage` |
| Salir | Cierra la sesión local y vacía el carrito |

## Integración con la API

| Acción | Endpoint |
| --- | --- |
| Listar productos | `GET /api/productos` |
| Detalle de producto | `GET /api/productos/{id}` |
| Crear producto | `POST /api/productos` |
| Actualizar producto | `PUT /api/productos/{id}` |
| Eliminar producto | `DELETE /api/productos/{id}` |
| Crear pedido | `POST /api/pedidos` con `{ userId, items: [{ productId, quantity }] }` |
| Listar pedidos | `GET /api/pedidos` |
| Historial por usuario | `GET /api/usuarios/{userId}/pedidos` |
| Cambiar estado | `PATCH /api/pedidos/{id}/estado` con `{ status }` |

El backend usa campos en inglés (`name`, `price`, `stock`, `category`,
`description`, `imageUrl`). El mapeo a los nombres en español que usa la UI está
centralizado en `src/api/api.js`.

## Scripts

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run preview  # previsualizar el build
npm run lint     # ESLint
```

## Estructura

```text
src/
├── api/           # cliente HTTP y mapeo de datos
├── componentes/   # Item, ItemList, ItemDetail, Cart, OrderList y layout
├── context/       # carrito y usuario activo
├── pages/         # una página por sección del menú
└── utils/         # formato de precios y fechas
```
