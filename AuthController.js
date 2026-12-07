// LOGIN: confere e-mail/senha (bcrypt) e devolve um token JWT válido por 1 dia
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { SECRET } = require('../middlewares/auth');

module.exports = {
    async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) return res.status(400).json({ erro: 'Informe e-mail e senha.' });
            const user = await User.findOne({ where: { email } });
            if (!user || !(await bcrypt.compare(password, user.password))) {
                return res.status(401).json({ erro: 'E-mail ou senha incorretos.' });
            }
            const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '1d' });
            res.status(200).json({ user: { id: user.id, name: user.name, email: user.email }, token });
        } catch (err) {
            console.error(err);
            res.status(500).json({ erro: 'Erro interno do servidor.' });
        }
    },
};
