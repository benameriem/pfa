const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// Login
router.post("/login", authController.login);

// Register
router.post("/register", authController.register);

// Exemple route protégée
router.get("/profile", authController.authenticateToken, (req, res) => {
  res.json({ message: "Route protégée", user: req.user });
});

module.exports = router;
