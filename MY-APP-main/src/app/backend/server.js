const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

// Connexion à MySQL
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Remplace par ton mot de passe MySQL si défini
  database: 'base myapp'
});

connection.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à MySQL :', err);
    return;
  }
  console.log('Connecté à MySQL');
  // Créer la table si elle n'existe pas
  connection.query(`
    CREATE TABLE IF NOT EXISTS temps (
      id INT AUTO_INCREMENT PRIMARY KEY,
      temps_moyen INT
    )
  `, (err) => {
    if (err) console.error('Erreur création table :', err);
    // Insérer une valeur par défaut
    connection.query('INSERT INTO temps (temps_moyen) VALUES (200) ON DUPLICATE KEY UPDATE temps_moyen=200', (err) => {
      if (err) console.error('Erreur insertion :', err);
    });
  });
});

// Route pour récupérer le temps moyen
app.get('/api/temps-moyen', (req, res) => {
  connection.query('SELECT temps_moyen FROM temps LIMIT 1', (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Erreur serveur' });
      return;
    }
    res.json({ tempsMoyen: results[0] ? results[0].temps_moyen : 200 });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));