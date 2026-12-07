/**
 * MIDDLEWARE DE AUTENTICAÇÃO JWT
 * Exige o header  Authorization: Bearer <token>  nas rotas que alteram dados.
 */
require('dotenv').config();
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'lolcodex_dev_secret';

function authMiddleware(req, res, next) {
    const token = (req.headers.authorization || '').split(' ')[1];
    if (!token) return res.status(401).json({ erro: 'Acesso negado: token não fornecido.' });
    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ erro: 'Token inválido ou expirado.' });
        req.userId = decoded.id;
        next();
    });
}

module.exports = { authMiddleware, SECRET };
