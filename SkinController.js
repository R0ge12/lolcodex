// CRUD de Skins — cada skin vem com o campeão (e o campeão com sua região)
const crud = require('./crudController');
const { Skin, Campeao, Regiao } = require('../models');
module.exports = crud(Skin, {
    include: [{ model: Campeao, as: 'campeao', attributes: ['id', 'nome', 'classe'],
                include: [{ model: Regiao, as: 'regiao', attributes: ['id', 'nome'] }] }],
});
