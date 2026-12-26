const projects = require('../data/projects');

exports.getAllProjects = (req, res) => {
  const { category } = req.query;
  let result = [...projects];

  if (category && category.toLowerCase() !== 'all') {
    result = result.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  res.json({ success: true, count: result.length, categories, data: result });
};
