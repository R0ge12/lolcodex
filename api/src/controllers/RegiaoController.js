// CRUD de Regiões de Runeterra
const crud = require('./crudController');
const { Regiao } = require('../models');
module.exports = crud(Regiao);
