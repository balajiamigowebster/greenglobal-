const { services, managementPillars } = require('../data/services');

exports.getAllServices = (req, res) => {
  res.json({
    success: true,
    count: services.length,
    data: services,
    managementPillars,
  });
};

exports.getServiceBySlug = (req, res) => {
  const { slug } = req.params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return res
      .status(404)
      .json({ success: false, message: 'Service not found' });
  }

  res.json({ success: true, data: service });
};
