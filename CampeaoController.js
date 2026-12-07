// CRUD de Campeões — cada campeão já vem com a sua região (JOIN via include)
const crud = require('./crudController');
const { Campeao, Regiao } = require('../models');
module.exports = crud(Campeao, { include: [{ model: Regiao, as: 'regiao', attributes: ['id', 'nome'] }] });
