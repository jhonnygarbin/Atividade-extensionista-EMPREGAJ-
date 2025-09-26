const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'empregaja'
});

db.connect((err) => {
    if (err) throw err;
    console.log('Conectado ao MySQL!');
});

app.get('/vagas', (req, res) => {
    db.query('SELECT * FROM vagas', (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

app.post('/vagas', (req, res) => {
    const { titulo, descricao, localidade, tipo, contato } = req.body;
    db.query('INSERT INTO vagas (titulo, descricao, localidade, tipo, contato) VALUES (?, ?, ?, ?, ?)',
        [titulo, descricao, localidade, tipo, contato],
        (err, result) => {
            if (err) throw err;
            res.sendStatus(200);
        });
});

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));