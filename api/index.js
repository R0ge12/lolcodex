/**
 * PONTO DE ENTRADA — LoL Codex API
 * 1) cria o banco se não existir  2) sincroniza tabelas  3) seed  4) sobe o servidor
 * Também serve o frontend (pasta ../site), então basta `npm start` e abrir http://localhost:3000
 */
require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const { sequelize } = require('./src/models');
const { cfg } = require('./src/config/database');
const seed = require('./seed');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'site')));
app.use(require('./src/routes'));

// Rota inexistente → 404
app.use((req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }));

(async () => {
    try {
        const conn = await mysql.createConnection({ host: cfg.host, port: cfg.port, user: cfg.user, password: cfg.pass });
        await conn.query(`CREATE DATABASE IF NOT EXISTS \`${cfg.nome}\` CHARACTER SET utf8mb4`);
        await conn.end();

        await sequelize.sync({ force: false });
        console.log('✅ Banco conectado e sincronizado.');
        await seed();

        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`🚀 http://localhost:${PORT}  (admin: /admin.html)`));
    } catch (err) {
        console.error('❌ Falha ao iniciar:', err.message);
    }
})();
