/**
 * FÁBRICA DE CONTROLLERS CRUD
 * Recebe um Model e devolve os 5 métodos de um CRUD REST completo.
 * Cada controller (Região, Campeão, Skin) usa esta função, evitando repetição.
 *
 *  index   GET    /recurso       → 200 lista (aceita filtros ?campo=valor)
 *  show    GET    /recurso/:id   → 200 ou 404
 *  store   POST   /recurso       → 201 criado, 400 dados inválidos
 *  update  PUT    /recurso/:id   → 200 atualizado, 404, 400
 *  destroy DELETE /recurso/:id   → 200 removido, 404, 409 (tem registros filhos)
 *  Qualquer erro inesperado      → 500
 */

// Traduz erros do Sequelize para o status HTTP adequado
function tratarErro(req, res, err) {
    const nome = err.name;
    if (nome === 'SequelizeValidationError' || nome === 'SequelizeUniqueConstraintError') {
        return res.status(400).json({ erro: err.errors.map(e => e.message).join('; ') });
    }
    if (nome === 'SequelizeForeignKeyConstraintError') {
        return req.method === 'DELETE'
            ? res.status(409).json({ erro: 'Não é possível excluir: existem registros vinculados.' })
            : res.status(400).json({ erro: 'O registro relacionado informado não existe.' });
    }
    console.error(err);
    return res.status(500).json({ erro: 'Erro interno do servidor.' });
}

// Mantém só os campos que pertencem ao modelo (ignora id, createdAt etc.)
function filtrarCampos(Model, corpo) {
    const permitidos = Object.keys(Model.getAttributes()).filter(c => !['id', 'createdAt', 'updatedAt'].includes(c));
    return Object.fromEntries(Object.entries(corpo || {}).filter(([k]) => permitidos.includes(k)));
}

module.exports = function crud(Model, { include = [] } = {}) {
    // Envolve cada método com try/catch único
    const seguro = fn => async (req, res) => {
        try { await fn(req, res); } catch (err) { tratarErro(req, res, err); }
    };

    return {
        index: seguro(async (req, res) => {
            const where = filtrarCampos(Model, req.query); // ex.: /campeoes?regiaoId=2
            const lista = await Model.findAll({ where, include, order: [['id', 'ASC']] });
            res.status(200).json(lista);
        }),

        show: seguro(async (req, res) => {
            const item = await Model.findByPk(req.params.id, { include });
            if (!item) return res.status(404).json({ erro: 'Registro não encontrado.' });
            res.status(200).json(item);
        }),

        store: seguro(async (req, res) => {
            const item = await Model.create(filtrarCampos(Model, req.body));
            res.status(201).json(item);
        }),

        update: seguro(async (req, res) => {
            const item = await Model.findByPk(req.params.id);
            if (!item) return res.status(404).json({ erro: 'Registro não encontrado.' });
            await item.update(filtrarCampos(Model, req.body));
            res.status(200).json(item);
        }),

        destroy: seguro(async (req, res) => {
            const item = await Model.findByPk(req.params.id);
            if (!item) return res.status(404).json({ erro: 'Registro não encontrado.' });
            await item.destroy();
            res.status(200).json({ mensagem: 'Registro removido com sucesso.' });
        }),
        seguro,
    };
};
