const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const DATA_FILE = './agendamentos.json';

// Inicializa o arquivo se não existir
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ appointments: [] }));
}

// Rota para salvar agendamento
app.post('/agendar', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const novo = { id: Date.now().toString(), ...req.body };
    data.appointments.push(novo);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json(novo);
});

// Rota para buscar por CPF
app.get('/consultar/:cpf', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const filtrados = data.appointments.filter(a => a.cpf === req.params.cpf);
    res.json(filtrados);
});

// Rota para cancelar
app.delete('/cancelar/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    data.appointments = data.appointments.filter(a => a.id !== req.params.id);
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    res.json({ ok: true });
});

app.listen(3001, () => console.log("Servidor rodando na porta 3001"));