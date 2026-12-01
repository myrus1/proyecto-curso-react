const API_URL = import.meta.env.VITE_API_URL ?? '';

export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80';

export const ORDER_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
];

export const STATUS_LABELS = {
  PENDING: 'Pendiente',
  CONFIRMED: 'Confirmado',
  SHIPPED: 'Enviado',
  DELIVERED: 'Entregado',
  CANCELLED: 'Cancelado',
};

const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
    ...options,
  });

  if (response.status === 204) {
    return null;
  }

  let body;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok) {
    const error = new Error(body?.message ?? `Error ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return body;
};

export const mapProduct = (product) => ({
  id: product.id,
  nombre: product.name,
  precio: product.price,
  stock: product.stock,
  categoria: product.category,
  descripcion: product.description,
  imagen: product.imageUrl || FALLBACK_IMAGE,
});

export const toProductPayload = (form) => ({
  name: form.nombre.trim(),
  price: Number(form.precio),
  stock: Number(form.stock),
  category: form.categoria.trim(),
  description: form.descripcion.trim(),
  imageUrl: form.imagen.trim(),
});

export const mapOrder = (order) => ({
  id: order.id,
  userId: order.userId,
  estado: order.status,
  fecha: order.createdAt,
  total: order.total,
  items: (order.items ?? []).map((item) => ({
    productId: item.productId,
    nombre: item.productName,
    cantidad: item.quantity,
    precioUnitario: item.unitPrice,
    subtotal: item.subtotal,
  })),
});

export const getProducts = async () =>
  (await request('/api/productos')).map(mapProduct);

export const getProductById = async (id) =>
  mapProduct(await request(`/api/productos/${id}`));

export const createProduct = (form) =>
  request('/api/productos', {
    method: 'POST',
    body: JSON.stringify(toProductPayload(form)),
  });

export const updateProduct = (id, form) =>
  request(`/api/productos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(toProductPayload(form)),
  });

export const deleteProduct = (id) =>
  request(`/api/productos/${id}`, { method: 'DELETE' });

export const createOrder = async (userId, items) =>
  mapOrder(
    await request('/api/pedidos', {
      method: 'POST',
      body: JSON.stringify({
        userId,
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.cantidad,
        })),
      }),
    })
  );

export const getOrders = async () =>
  (await request('/api/pedidos')).map(mapOrder);

export const getOrdersByUser = async (userId) =>
  (await request(`/api/usuarios/${userId}/pedidos`)).map(mapOrder);

export const updateOrderStatus = async (id, status) =>
  mapOrder(
    await request(`/api/pedidos/${id}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
  );
