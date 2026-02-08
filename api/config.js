const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'projet_app'
});

db.connect((err) => {
    if (err) {
        console.log('Erreur connexion DB:', err);
        return;
    }
    console.log('Connexion MySQL OK');
});

module.exports = db;
