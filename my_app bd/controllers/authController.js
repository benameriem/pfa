const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Clé secrète pour JWT
const JWT_SECRET = "monsecretJWT2025"; // à changer et mettre dans .env

// Login
exports.login = (req, res) => {
  const { username, password } = req.body;

  User.findByUsername(username, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0) return res.status(401).json({ message: "Utilisateur non trouvé" });

    const user = results[0];
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ error: err });
      if (!isMatch) return res.status(401).json({ message: "Mot de passe incorrect" });

      // Générer le token JWT
      const token = jwt.sign(
        { userId: user.id, username: user.username },
        JWT_SECRET,
        { expiresIn: "2h" } // le token expire après 2h
      );

      res.json({ message: "Connexion réussie", token });
    });
  });
};

// Création d'utilisateur
exports.register = (req, res) => {
  const { username, password } = req.body;

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: err });

    User.create(username, hash, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Utilisateur créé", userId: result.insertId });
    });
  });
};

// Middleware pour protéger les routes
exports.authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) return res.status(401).json({ message: "Token manquant" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Token invalide" });
    req.user = user; // info du user disponible dans req.user
    next();
  });
};
