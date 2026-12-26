const API_BASE = import.meta.env.VITE_API_URL || '/api';

let staticProductsCache = null;
let staticServicesCache = null;
let staticProjectsCache = null;
let staticBlogsCache = null;

async function requestApi(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('API_UNAVAILABLE');
  }

  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || 'Something went wrong');
  }
  return payload;
}

async function loadStaticProducts() {
  if (!staticProductsCache) {
    const res = await fetch('/data/products.json');
    staticProductsCache = await res.json();
  }
  return staticProductsCache;
}

async function loadStaticServices() {
  if (!staticServicesCache) {
    const res = await fetch('/data/services.json');
    staticServicesCache = await res.json();
  }
  return staticServicesCache;
}

async function loadStaticProjects() {
  if (!staticProjectsCache) {
    const res = await fetch('/data/projects.json');
    staticProjectsCache = await res.json();
  }
  return staticProjectsCache;
}

async function loadStaticBlogs() {
  if (!staticBlogsCache) {
    const res = await fetch('/data/blogs.json');
    staticBlogsCache = await res.json();
  }
  return staticBlogsCache;
}

function queryLocalProducts(allProducts, params = {}) {
  const {
    category,
    featured,
    search,
    sort = 'newest',
    page = 1,
    limit = 24,
  } = params;

  let result = [...allProducts];

  if (category && String(category).toLowerCase() !== 'all') {
    result = result.filter(
      (p) => p.category.toLowerCase() === String(category).toLowerCase()
    );
  }

  if (String(featured) === 'true') {
    result = result.filter((p) => p.featured);
  }

  if (search) {
    const q = String(search).toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.variant && p.variant.toLowerCase().includes(q)) ||
        (p.shortDescription && p.shortDescription.toLowerCase().includes(q)) ||
        (p.sku && p.sku.toLowerCase().includes(q)) ||
        p.category.toLowerCase().includes(q)
    );
  }

  if (sort === 'price_asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (sort === 'name_asc') {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  const total = result.length;
  const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 24));
  const totalPages = Math.max(1, Math.ceil(total / parsedLimit));
  const parsedPage = Math.min(totalPages, Math.max(1, parseInt(page, 10) || 1));
  const startIndex = (parsedPage - 1) * parsedLimit;
  const paginated = result.slice(startIndex, startIndex + parsedLimit);

  const categoryCounts = allProducts.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const categories = [
    'All',
    ...Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name),
  ];

  return {
    success: true,
    total,
    totalCatalog: allProducts.length,
    count: paginated.length,
    page: parsedPage,
    limit: parsedLimit,
    totalPages,
    categories,
    data: paginated,
  };
}

export const api = {
  getProducts: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    try {
      return await requestApi(`/products${query ? `?${query}` : ''}`);
    } catch {
      const all = await loadStaticProducts();
      return queryLocalProducts(all, params);
    }
  },

  getProduct: async (idOrSlug) => {
    try {
      return await requestApi(`/products/${idOrSlug}`);
    } catch {
      const all = await loadStaticProducts();
      const found = all.find(
        (p) => String(p.id) === String(idOrSlug) || p.slug === idOrSlug
      );
      if (!found) throw new Error('Product not found');
      return { success: true, data: found };
    }
  },

  getServices: async () => {
    try {
      return await requestApi('/services');
    } catch {
      const payload = await loadStaticServices();
      return {
        success: true,
        count: payload.data.length,
        data: payload.data,
        managementPillars: payload.managementPillars,
      };
    }
  },

  getService: async (slug) => {
    try {
      return await requestApi(`/services/${slug}`);
    } catch {
      const payload = await loadStaticServices();
      const found = payload.data.find((s) => s.slug === slug);
      if (!found) throw new Error('Service not found');
      return { success: true, data: found };
    }
  },

  getProjects: async (category) => {
    try {
      return await requestApi(
        `/projects${
          category && category !== 'All'
            ? `?category=${encodeURIComponent(category)}`
            : ''
        }`
      );
    } catch {
      const all = await loadStaticProjects();
      const filtered =
        category && category !== 'All'
          ? all.filter((p) => p.category.toLowerCase() === category.toLowerCase())
          : all;
      const categories = ['All', ...new Set(all.map((p) => p.category))];
      return { success: true, count: filtered.length, categories, data: filtered };
    }
  },

  getBlogs: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    try {
      return await requestApi(`/blogs${query ? `?${query}` : ''}`);
    } catch {
      const all = await loadStaticBlogs();
      let result = [...all];
      if (params.category && params.category !== 'All') {
        result = result.filter(
          (b) => b.category.toLowerCase() === params.category.toLowerCase()
        );
      }
      if (params.search) {
        const q = params.search.toLowerCase().trim();
        result = result.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.excerpt.toLowerCase().includes(q) ||
            b.locationTag.toLowerCase().includes(q) ||
            b.areasCovered.some((a) => a.toLowerCase().includes(q))
        );
      }
      const categories = ['All', ...new Set(all.map((b) => b.category))];
      return { success: true, count: result.length, categories, data: result };
    }
  },

  getBlog: async (slug) => {
    try {
      return await requestApi(`/blogs/${slug}`);
    } catch {
      const all = await loadStaticBlogs();
      const found = all.find((b) => b.slug === slug);
      if (!found) throw new Error('Blog article not found');
      const related = all.filter((b) => b.slug !== slug).slice(0, 3);
      return { success: true, data: found, related };
    }
  },

  createOrder: async (orderPayload) => {
    try {
      return await requestApi('/orders', {
        method: 'POST',
        body: JSON.stringify(orderPayload),
      });
    } catch {
      const all = await loadStaticProducts();
      let subtotal = 0;
      const verifiedItems = (orderPayload.items || []).map((item) => {
        const prod = all.find((p) => p.id === Number(item.productId));
        const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
        const unitPrice = prod ? prod.price : 0;
        const lineTotal = unitPrice * qty;
        subtotal += lineTotal;
        return {
          productId: item.productId,
          name: prod ? prod.name : 'Product',
          variant: prod ? prod.variant : '',
          unitPrice,
          quantity: qty,
          lineTotal,
        };
      });
      const shipping = subtotal >= 5000 ? 0 : 250;
      const orderId = `GGL-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
      return {
        success: true,
        message: 'Order prepared! Please confirm via WhatsApp.',
        data: {
          orderId,
          createdAt: new Date().toISOString(),
          status: 'confirmed',
          customer: orderPayload.customer,
          items: verifiedItems,
          notes: orderPayload.notes || '',
          pricing: {
            currency: 'INR',
            subtotal,
            shipping,
            total: subtotal + shipping,
          },
        },
      };
    }
  },

  submitContact: async (contactPayload) => {
    try {
      return await requestApi('/contact', {
        method: 'POST',
        body: JSON.stringify(contactPayload),
      });
    } catch {
      return {
        success: true,
        message:
          'Thank you for contacting Green Global Landscape! For fastest response, you can also message us on WhatsApp at +91 7603892417.',
        data: {
          id: `INQ-${Math.random().toString(16).slice(2, 8).toUpperCase()}`,
          ...contactPayload,
        },
      };
    }
  },
};

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
  }).format(amount);
}
