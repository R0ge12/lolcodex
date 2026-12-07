/** CARGA INICIAL: admin + dados de exemplo (só insere se as tabelas estiverem vazias) */
const bcrypt = require('bcrypt');
const { Regiao, Campeao, Skin, User } = require('./src/models');

module.exports = async function seed() {
    if (!(await User.findOne({ where: { email: 'admin@lolcodex.com' } }))) {
        await User.create({ name: 'Administrador', email: 'admin@lolcodex.com', password: await bcrypt.hash('admin123', 10) });
        console.log('👤 Admin criado: admin@lolcodex.com / admin123');
    }
    if (await Regiao.count()) return;

    const r = await Regiao.bulkCreate([
        { nome: 'Demacia', descricao: 'Reino militarizado que preza pela justiça e pela honra.' },
        { nome: 'Noxus',   descricao: 'Império expansionista onde a força é o que conta.' },
        { nome: 'Ionia',   descricao: 'Terra de magia natural e espiritual, em busca de equilíbrio.' },
        { nome: 'Piltover',descricao: 'Cidade do progresso, da inovação e do comércio.' },
        { nome: 'Zaun',    descricao: 'Cidade subterrânea de química, caos e experimentos.' },
    ]);
    const [dem, nox, ion, pil, zau] = r.map(x => x.id);

    const c = await Campeao.bulkCreate([
        { nome: 'Garen',  titulo: 'O Poder de Demacia',     classe: 'Lutador',   rota: 'Topo',     dificuldade: 3, regiaoId: dem },
        { nome: 'Lux',    titulo: 'A Dama Luminosa',        classe: 'Mago',      rota: 'Meio',     dificuldade: 5, regiaoId: dem },
        { nome: 'Darius', titulo: 'A Mão de Noxus',         classe: 'Lutador',   rota: 'Topo',     dificuldade: 2, regiaoId: nox },
        { nome: 'Ahri',   titulo: 'A Raposa de Nove Caudas',classe: 'Mago',      rota: 'Meio',     dificuldade: 5, regiaoId: ion },
        { nome: 'Yasuo',  titulo: 'O Imperdoável',          classe: 'Lutador',   rota: 'Meio',     dificuldade: 8, regiaoId: ion },
        { nome: 'Ezreal', titulo: 'O Explorador Pródigo',   classe: 'Atirador',  rota: 'Atirador', dificuldade: 7, regiaoId: pil },
        { nome: 'Jinx',   titulo: 'A Atiradora Desgovernada',classe: 'Atirador', rota: 'Atirador', dificuldade: 6, regiaoId: zau },
    ]);
    const id = n => c.find(x => x.nome === n).id;

    await Skin.bulkCreate([
        { nome: 'Garen Rei-Deus',        raridade: 'Lendária', preco_rp: 1820, campeaoId: id('Garen') },
        { nome: 'Lux Elementalista',     raridade: 'Ultimate', preco_rp: 3250, campeaoId: id('Lux') },
        { nome: 'Lux Guardiã Estelar',   raridade: 'Épica',    preco_rp: 1350, campeaoId: id('Lux') },
        { nome: 'Ahri Estrela Pop',      raridade: 'Épica',    preco_rp: 1350, campeaoId: id('Ahri') },
        { nome: 'Yasuo Meio-Dia',        raridade: 'Épica',    preco_rp: 1350, campeaoId: id('Yasuo') },
        { nome: 'Ezreal Fulgor Pulsante',raridade: 'Épica',    preco_rp: 1350, campeaoId: id('Ezreal') },
        { nome: 'Jinx Estouro de Fogos', raridade: 'Épica',    preco_rp: 1350, campeaoId: id('Jinx') },
    ]);
    console.log('🌱 Dados de exemplo inseridos.');
};
