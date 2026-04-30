# Projeto 1 - Agenda Eletrônica (MongoDB)

**Disciplina:** EC48B-C71 — Programação Web Back-End 
**Instituição:** Universidade Tecnológica Federal do Paraná (UTFPR) - Campus Cornélio Procópio 
**Estudante:** Samuel Ueno Fernandes - 2678314

O projeto consiste na criação de um conjunto de classes de acesso a um banco de dados MongoDB utilizando a biblioteca nativa `mongodb`.

## Estrutura do Projeto
- `src/db/conexao.js`: Gerencia a conexão com o MongoDB.
- `src/models/`: Classes de acesso a dados (Usuário, Evento, Participante).
- `src/utils/log.js`: Responsável por interceptar e gravar erros físicos (`fs.appendFileSync`) na pasta `/logs`.
- `index.js`: Arquivo principal que demonstra o funcionamento (casos de uso e forçamento de erros).

## Como rodar
1. Clone o repositório.
2. Rode `npm install` para instalar as dependências.
3. Renomeie o arquivo `.env.example` para `.env` e configure com seu banco de dados local.
4. Execute `node index.js`.
