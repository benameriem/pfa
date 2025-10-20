const Application = require('../models/applicationModel');

exports.getAllApps = async (req, res) => {
  try {
    const apps = await Application.getAll();
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAppById = async (req, res) => {
  try {
    const app = await Application.getById(req.params.id);
    if (!app) return res.status(404).json({ error: 'Application non trouvée' });
    res.json(app);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createApp = async (req, res) => {
  try {
    const newApp = await Application.create(req.body);
    res.status(201).json(newApp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateApp = async (req, res) => {
  try {
    const updated = await Application.update(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteApp = async (req, res) => {
  try {
    const result = await Application.delete(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
