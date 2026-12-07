# ⚔️ LoL Codex — Enciclopédia de League of Legends (Trabalho Avaliativo 3 · Programação Web II)

Aplicação Full Stack: API REST (Node + Express + Sequelize + MySQL) e frontend dinâmico com `fetch()`.
Projeto de fãs, sem vínculo com a Riot Games. Os dados do seed são de exemplo e podem ser editados no painel admin.

## Como rodar
1. Tenha o **MySQL** ligado e o **Node 18+** instalado.
2. `cd api && cp .env.example .env` e coloque a **senha do seu MySQL** no `.env`.
3. `npm install` e depois `npm start` (o banco `lolcodex`, as tabelas e os dados de exemplo são criados sozinhos).
4. Site: **http://localhost:3000** · Admin: **http://localhost:3000/admin.html**
   Login: `admin@lolcodex.com` / `admin123`

## Modelagem (3 entidades relacionadas)
```
Região (1) ──< Campeão (1) ──< Skin
regioes.id ← campeoes.regiaoId      campeoes.id ← skins.campeaoId   (FKs, onDelete RESTRICT)
```

## API
| Método | Rota | Acesso | Status |
|---|---|---|---|
| GET | `/regioes`, `/campeoes`, `/skins` (+ `/:id`) | público | 200 / 404 |
| POST | `/regioes`, `/campeoes`, `/skins` | JWT | 201 / 400 / 401 |
| PUT | `/<recurso>/:id` | JWT | 200 / 400 / 404 |
| DELETE | `/<recurso>/:id` | JWT | 200 / 404 / 409 (tem filhos) |
| POST | `/login` | público | 200 / 401 |

Qualquer falha inesperada retorna **500**. Filtros: `GET /campeoes?regiaoId=1`.

## Frontend
Um único arquivo, `site/index.html` (HTML + CSS + JS embutidos), com site público e painel admin (`#admin`).
- **Site:** hero com contadores, cards de regiões (clicar filtra os campeões), busca + select de região + chips de classe, modal de detalhes do campeão e cards de skins com filtro de raridade. Tudo montado com `fetch()` a partir da API.
- **Admin:** CRUD completo das 3 entidades; selects de Região/Campeão preenchidos via `fetch()`.
- **Modo demonstração:** se a API não responder (ex.: GitHub Pages), o próprio frontend usa os dados de exemplo no navegador (localStorage), com CRUD funcional. Serve só como vitrine; a nota vale pelo sistema com API + MySQL.
- **GitHub Pages:** publique `index.html` na raiz do repositório (ou na pasta `/docs`). Para apontar para uma API hospedada, altere `API_BASE` no topo do script.

## Ícones
Biblioteca **Uicons (Flaticon)**, carregada por CDN no `<head>`; a atribuição "Uicons by Flaticon" está no rodapé (exigida pela licença). Se um ícone não existir ou a CDN falhar, o código troca automaticamente por um emoji.

## Estrutura (camadas)
- `api/src/models/index.js` — tabelas e relacionamentos
- `api/src/controllers/` — lógica (`crudController.js` gera o CRUD; um controller por entidade)
- `api/src/routes/index.js` — rotas + proteção JWT · `api/seed.js` — dados de exemplo · `site/index.html` — frontend

## Roteiro para a defesa
- Onde as FKs são criadas? → `hasMany/belongsTo` em `models/index.js`.
- Por que apagar uma região com campeões retorna 409? → `onDelete: 'RESTRICT'` + `tratarErro`.
- Como o PUT sabe qual registro alterar? → `req.params.id` + `findByPk` (404 se não existir).
- Como o token protege as rotas? → `authMiddleware` valida o JWT antes do controller.
- Como o select de região é preenchido no formulário? → `fetch('/regioes')` em `montarFormulario()` (admin.js).
