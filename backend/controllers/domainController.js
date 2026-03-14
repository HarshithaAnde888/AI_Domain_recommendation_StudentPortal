const Domain = require("../models/Domain");

/* Get all domains */
exports.getDomains = async (req, res) => {
  try {
    const domains = await Domain.find();
    res.json(domains);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* Add domain (Admin) */
exports.addDomain = async (req, res) => {
  try {
    const domain = new Domain(req.body);
    await domain.save();
    res.json({ message: "Domain added successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* Get single domain */
exports.getDomainById = async (req, res) => {
  try {
    const domain = await Domain.findById(req.params.id);
    res.json(domain);
  } catch {
    res.status(404).json({ message: "Domain not found" });
  }
};
