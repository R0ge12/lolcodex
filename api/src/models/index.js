/**
 * MODELOS (tabelas) E RELACIONAMENTOS — LoL Codex
 *
 *   Região 1 ──── N Campeão 1 ──── N Skin
 *
 *  - Uma região (Demacia, Noxus...) tem vários campeões   (campeoes.regiaoId  → regioes.id)
 *  - Um campeão tem várias skins                          (skins.campeaoId    → campeoes.id)
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const obrigatorio = { allowNull: false, validate: { notEmpty: true } };

const Regiao = sequelize.define('Regiao', {
    nome:      { type: DataTypes.STRING, unique: true, allowNull: false, validate: { notEmpty: true } },
    descricao: { type: DataTypes.TEXT, allowNull: true },
}, { tableName: 'regioes' });

const Campeao = sequelize.define('Campeao', {
    nome:        { type: DataTypes.STRING, unique: true, allowNull: false, validate: { notEmpty: true } },
    titulo:      { type: DataTypes.STRING, ...obrigatorio },
    classe:      { type: DataTypes.ENUM('Lutador', 'Mago', 'Assassino', 'Atirador', 'Suporte', 'Tanque'), allowNull: false },
    rota:        { type: DataTypes.ENUM('Topo', 'Selva', 'Meio', 'Atirador', 'Suporte'), allowNull: false },
    dificuldade: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 10 } },
}, { tableName: 'campeoes' });

const Skin = sequelize.define('Skin', {
    nome:      { type: DataTypes.STRING, ...obrigatorio },
    raridade:  { type: DataTypes.ENUM('Épica', 'Lendária', 'Ultimate', 'Mítica'), allowNull: false },
    preco_rp:  { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } },
}, { tableName: 'skins' });

const User = sequelize.define('User', {
    name:     { type: DataTypes.STRING, allowNull: false },
    email:    { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false }, // hash bcrypt
}, { tableName: 'users' });

// RESTRICT: não deixa apagar região/campeão que ainda tenha filhos
Regiao.hasMany(Campeao,  { foreignKey: { name: 'regiaoId', allowNull: false }, as: 'campeoes', onDelete: 'RESTRICT' });
Campeao.belongsTo(Regiao,{ foreignKey: 'regiaoId', as: 'regiao' });
Campeao.hasMany(Skin,    { foreignKey: { name: 'campeaoId', allowNull: false }, as: 'skins', onDelete: 'RESTRICT' });
Skin.belongsTo(Campeao,  { foreignKey: 'campeaoId', as: 'campeao' });

module.exports = { sequelize, Regiao, Campeao, Skin, User };
