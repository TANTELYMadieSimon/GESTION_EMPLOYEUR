const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Base de données SQLite
const db = new sqlite3.Database('./employes.db');

// Création de la table
db.run(`
  CREATE TABLE IF NOT EXISTS employes (
    numEmp INTEGER PRIMARY KEY AUTOINCREMENT,
    nom TEXT NOT NULL,
    nbJours INTEGER NOT NULL,
    tauxJournalier REAL NOT NULL
  )
`);

// GET - Recherche d'employés
app.get('/api/employes/search', (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Terme de recherche requis' });
  }
  
  db.all(
    "SELECT * FROM employes WHERE nom LIKE ? ORDER BY numEmp DESC",
    [`%${q}%`],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ success: true, data: rows });
    }
  );
});

// GET - Statistiques (TOUT EN MGA)
app.get('/api/employes/stats', (req, res) => {
  db.all('SELECT * FROM employes', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    const salariesMGA = rows.map(emp => emp.nbJours * emp.tauxJournalier);
    const totalSalairesMGA = salariesMGA.reduce((sum, s) => sum + s, 0);
    const minSalaireMGA = rows.length > 0 ? Math.min(...salariesMGA) : 0;
    const maxSalaireMGA = rows.length > 0 ? Math.max(...salariesMGA) : 0;
    const moyenneSalairesMGA = rows.length > 0 ? totalSalairesMGA / rows.length : 0;
    
    const stats = {
      totalEmployes: rows.length,
      totalSalairesMGA: totalSalairesMGA,
      minSalaireMGA: minSalaireMGA,
      maxSalaireMGA: maxSalaireMGA,
      moyenneSalairesMGA: moyenneSalairesMGA
    };
    
    console.log('Stats retournées:', stats);
    res.json({ success: true, data: stats });
  });
});

// 2. ENSUITE la route GET tous les employés (sans paramètre)
app.get('/api/employes', (req, res) => {
  db.all('SELECT * FROM employes ORDER BY numEmp DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true, data: rows });
  });
});

// 3. ENFIN la route avec paramètre :id
app.get('/api/employes/:id', (req, res) => {
  const { id } = req.params;
  
  // Vérifier que l'ID est un nombre
  if (isNaN(id)) {
    res.status(400).json({ error: 'ID invalide' });
    return;
  }
  
  db.get('SELECT * FROM employes WHERE numEmp = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: 'Employé non trouvé' });
      return;
    }
    res.json({ success: true, data: row });
  });
});

// POST - Ajouter un employé
app.post('/api/employes', (req, res) => {
  const { nom, nbJours, tauxJournalier } = req.body;
  
  if (!nom || !nbJours || !tauxJournalier) {
    res.status(400).json({ error: 'Tous les champs sont requis' });
    return;
  }
  
  db.run(
    'INSERT INTO employes (nom, nbJours, tauxJournalier) VALUES (?, ?, ?)',
    [nom, nbJours, tauxJournalier],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ 
        success: true, 
        data: { id: this.lastID, nom, nbJours, tauxJournalier },
        message: 'Employé ajouté avec succès'
      });
    }
  );
});

// PUT - Modifier un employé
app.put('/api/employes/:id', (req, res) => {
  const { nom, nbJours, tauxJournalier } = req.body;
  const { id } = req.params;
  
  db.run(
    'UPDATE employes SET nom = ?, nbJours = ?, tauxJournalier = ? WHERE numEmp = ?',
    [nom, nbJours, tauxJournalier, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: 'Employé non trouvé' });
        return;
      }
      res.json({ success: true, message: 'Employé modifié avec succès' });
    }
  );
});

// DELETE - Supprimer un employé
app.delete('/api/employes/:id', (req, res) => {
  const { id } = req.params;
  
  db.run('DELETE FROM employes WHERE numEmp = ?', id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: 'Employé non trouvé' });
      return;
    }
    res.json({ success: true, message: 'Employé supprimé avec succès' });
  });
});

// Route de base
app.get('/', (req, res) => {
  res.json({ 
    success: true,
    message: 'API Gestion des Employés',
    version: '1.0.0',
    endpoints: {
      employes: 'GET /api/employes',
      employeById: 'GET /api/employes/:id',
      create: 'POST /api/employes',
      update: 'PUT /api/employes/:id',
      delete: 'DELETE /api/employes/:id',
      stats: 'GET /api/employes/stats',
      search: 'GET /api/employes/search?q=nom'
    }
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route non trouvée' });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📋 API disponible : http://localhost:${PORT}/api/employes`);
});