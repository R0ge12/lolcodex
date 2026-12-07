/**
 * ROTAS DA API
 * GET é público (o site usa). POST, PUT e DELETE exigem token JWT.
 */
const { Router } = require('express');
const { authMiddleware } = require('../middlewares/auth');
const AuthController = require('../controllers/AuthController');

const routes = Router();
routes.post('/login', AuthController.login);

// Monta as 5 rotas REST de um recurso
function recurso(caminho, ctrl) {
    routes.get(`/${caminho}`, ctrl.index);
    routes.get(`/${caminho}/:id`, ctrl.show);
    routes.post(`/${caminho}`, authMiddleware, ctrl.store);
    routes.put(`/${caminho}/:id`, authMiddleware, ctrl.update);
    routes.delete(`/${caminho}/:id`, authMiddleware, ctrl.destroy);
}

recurso('regioes',  require('../controllers/RegiaoController'));
recurso('campeoes', require('../controllers/CampeaoController'));
recurso('skins',    require('../controllers/SkinController'));

module.exports = routes;
