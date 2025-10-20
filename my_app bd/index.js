// index.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Route de test (toujours disponible)
app.get('/api/test', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT NOW() as time');
    res.json({
      message: "✅ Connexion réussie à la base de données !",
      time: rows[0].time
    });
  } catch (err) {
    console.error("Erreur SQL :", err);
    res.status(500).json({ error: "❌ Échec de la connexion à la base de données" });
  }
});

// Chargement sécurisé des routes d'applications
try {
  const appRoutes = require('./routes/appRoutes');
  app.use('/api/applications', appRoutes);
} catch (err) {
  console.error('⚠️ Impossible de charger les routes /api/applications :', err.message);
  // On continue quand même le serveur pour que / et /api/test restent accessibles
}

// Route d'accueil (page interactive)
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Backend - Dashboard Lumière</title></head>
      <body style="font-family: Arial, sans-serif; padding: 2rem; max-width: 800px; margin: 0 auto;">
        <h1>🚀 Backend du Dashboard Lumière</h1>
        <p>✅ Serveur opérationnel et connecté à la base de données.</p>
        <h2>🔗 Endpoints disponibles :</h2>
        <ul>
          <li><a href="/api/test">/api/test</a> → Test de connexion</li>
          <li><a href="/api/applications">/api/applications</a> → Liste des applications</li>
        </ul>
        <p><em>Utilise ces endpoints dans ton frontend Angular ou Postman.</em></p>
        <p style="color: gray; font-size: 0.9em;">
          💡 Si /api/applications ne fonctionne pas, vérifie les fichiers :
          <code>routes/appRoutes.js</code>, <code>controllers/appController.js</code>, 
          et <code>models/applicationModel.js</code>.
        </p>
      </body>
    </html>
  `);
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`[dotenv] Variables d'environnement chargées depuis .env`);
  console.log(`🚀 Serveur en cours d'exécution sur http://localhost:${PORT}`);
});