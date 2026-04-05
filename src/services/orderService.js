/**
 * orderService.js  ← ADD as src/services/orderService.js in your frontend
 */

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem('mj_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const res  = await fetch(`${BASE}${url}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

export async function placeOrderApi({ cartItems, form, payMethod, subtotal, delivery, total }) {
  // cartItems from the real backend have _id (UUID) not numeric id
  const orderItems = cartItems.map(item => ({
    product:  item.id,   // UUID from Supabase
    name:     item.name,
    image:    item.image,
    price:    item.price,
    size:     item.size   || null,
    quantity: item.quantity,
  }));

  const data = await authFetch('/api/orders', {
    method: 'POST',
    body: JSON.stringify({
      orderItems,
      shippingAddress: {
        name:    form.name,
        phone:   form.phone,
        address: form.address,
        city:    form.city,
        pincode: form.pincode,
      },
      paymentMethod:  payMethod,
      subtotal,
      deliveryCharge: delivery,
      discount:       0,
      totalAmount:    total,
    }),
  });
  return data.order;
}

export async function getMyOrdersApi() {
  const data = await authFetch('/api/orders/my-orders');
  return data.orders;
}

export async function getOrderByIdApi(id) {
  const data = await authFetch(`/api/orders/${id}`);
  return data.order;
}

export async function createRazorpayOrderApi(amount) {
  return authFetch('/api/orders/create-razorpay-order', {
    method: 'POST',
    body: JSON.stringify({ amount }),
  });
}

export async function verifyPaymentApi(orderId, paymentData) {
  return authFetch(`/api/orders/${orderId}/verify-payment`, {
    method: 'POST',
    body: JSON.stringify(paymentData),
  });
}
