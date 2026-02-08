const express = require('express');
const router = express.Router();
const db = require('../config');
app.use(express.json());
// GET all students
router.get('/', (req, res) => {
    db.query('SELECT * FROM students ORDER BY id DESC', (err, result) => {
        if (err) return res.status(500).send(err);
        res.json(result);
    });
});

// GET detail
router.get('/:id', (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM students WHERE id=?', [id], (err, result) => {
        if (err) return res.status(500).send(err);
        if (result.length === 0) return res.status(404).json({ message: 'Étudiant introuvable' });
        res.json(result[0]);
    });
});

// POST add
router.post('/ajout', (req, res) => {
    const { nom, prenom, age, telephone, sexe } = req.body;

   db.query(
        'INSERT INTO students (nom, prenom, age, telephone, sexe) VALUES (?, ?, ?, ?, ?)',
        [nom, prenom, age, telephone, sexe],
        (err, result) => {
            if (err) return res.status(500).send(err);
            res.json({ id: result.insertId, message: 'Étudiant ajouté avec succès' });
        }
    );
});

// PUT update
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { nom, prenom, age, telephone, sexe } = req.body;

    db.query(
        'UPDATE students SET nom=?, prenom=?, age=?, telephone=?, sexe=? WHERE id=? ',
        [nom, prenom, age, telephone, sexe, id],
        (err) => {
            if (err) return res.status(500).send(err);
            res.json({ message: 'Étudiant modifié avec succès' });
        }
    );
});

// DELETE
router.delete('/:id', (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM students WHERE id=?', [id], (err) => {
        if (err) return res.status(500).send(err);
        res.json({ message: 'Étudiant supprimé avec succès' });
    });
});

module.exports = router;
