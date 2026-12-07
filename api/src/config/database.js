/**
 * CONEXÃO COM O BANCO (Sequelize + MySQL)
 * Os dados vêm de variáveis de ambiente (.env), nunca fixos no código.
 */
require('dotenv').config();
const { Sequelize } = require('sequelize');

const cfg = {
    nome:  process.env.DB_NAME || 'lolcodex',
    user:  process.env.DB_USER || 'root',
    pass:  process.env.DB_PASS || '',
    host:  process.env.DB_HOST || 'localhost',
    port:  Number(process.env.DB_PORT) || 3306,
};

const sequelize = new Sequelize(cfg.nome, cfg.user, cfg.pass, {
    host: cfg.host, port: cfg.port, dialect: 'mysql', logging: false,
});

module.exports = sequelize;
module.exports.cfg = cfg;
