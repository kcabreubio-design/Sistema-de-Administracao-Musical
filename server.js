const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');

const app = express();
const db = new Database('musicos.db');

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Serve o index.html automaticamente

// Cria a tabela de músicos se ela não existir
db.prepare(`
  CREATE TABLE IF NOT EXISTS musicos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    instrumento TEXT,
    localidade TEXT,
    cargo TEXT,
    nivel TEXT
  )
`).run();

// Buscar todos os músicos do banco de dados
app.get('/api/musicos', (req, res) => {
    try {
        const rows = db.prepare('SELECT * FROM musicos').all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando com sucesso!`);
});