const blogs = require('../data/blogs');

exports.getAllBlogs = (req, res) => {
  const { category, search } = req.query;
  let result = [...blogs];

  if (category && category.toLowerCase() !== 'all') {
    result = result.filter(
      (b) => b.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    const q = search.toLowerCase().trim();
    result = result.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.locationTag.toLowerCase().includes(q) ||
        b.areasCovered.some((a) => a.toLowerCase().includes(q))
    );
  }

  const categories = ['All', ...new Set(blogs.map((b) => b.category))];
  res.json({ success: true, count: result.length, categories, data: result });
};

exports.getBlogBySlug = (req, res) => {
  const { slug } = req.params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return res
      .status(404)
      .json({ success: false, message: 'Blog article not found' });
  }

  const related = blogs.filter((b) => b.slug !== slug).slice(0, 3);
  res.json({ success: true, data: blog, related });
};
