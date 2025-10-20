const db = require("../db");

// Vérifier login
exports.findByUsername = (username, callback) => {
  db.query("SELECT * FROM users WHERE username = ?", [username], callback);
};

// Créer un utilisateur
exports.create = (username, password, callback) => {
  db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, password], callback);
};
