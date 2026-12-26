const products = require('../data/products');

exports.getAllProducts = (req, res) => {
  const {
    category,
    featured,
    search,
    sort = 'newest',
    page = '1',
    limit = '24',
  } = req.query;

  let result = [...products];

  if (category && category.toLowerCase() !== 'all') {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (featured === 'true') {
    result = result.filter((p) => p.featured);
  }

  if (search) {
    const q = search.toLowerCase().trim();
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
  const parsedPage = Math.min(
    totalPages,
    Math.max(1, parseInt(page, 10) || 1)
  );
  const startIndex = (parsedPage - 1) * parsedLimit;
  const paginated = result.slice(startIndex, startIndex + parsedLimit);

  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const categories = [
    'All',
    ...Object.entries(categoryCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name),
  ];

  res.json({
    success: true,
    total,
    totalCatalog: products.length,
    count: paginated.length,
    page: parsedPage,
    limit: parsedLimit,
    totalPages,
    categories,
    data: paginated,
  });
};

exports.getProductBySlugOrId = (req, res) => {
  const { idOrSlug } = req.params;
  const product = products.find(
    (p) => String(p.id) === idOrSlug || p.slug === idOrSlug
  );

  if (!product) {
    return res
      .status(404)
      .json({ success: false, message: 'Product not found' });
  }

  res.json({ success: true, data: product });
};
