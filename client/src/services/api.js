const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || 'Something went wrong');
  }
  return payload;
}

export const api = {
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products${query ? `?${query}` : ''}`);
  },
  getProduct: (idOrSlug) => request(`/products/${idOrSlug}`),
  getServices: () => request('/services'),
  getService: (slug) => request(`/services/${slug}`),
  getProjects: (category) =>
    request(`/projects${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`),
  createOrder: (orderPayload) =>
    request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderPayload),
    }),
  submitContact: (contactPayload) =>
    request('/contact', {
      method: 'POST',
      body: JSON.stringify(contactPayload),
    }),
};

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}
