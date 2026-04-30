const { pegarBanco } = require('../db/conexao');
const { registrarErro } = require('../utils/log');

class Usuario {
    constructor() {
        this.colecao = pegarBanco().collection('usuarios');
    }

    async inserir(dados) {
        try {
            // Validação simples
            if (!dados.nome || !dados.email || !dados.senha) {
                throw new Error("Os campos nome, email e senha são obrigatórios.");
            }

            const novoUsuario = {
                nome: dados.nome,
                email: dados.email,
                senha: dados.senha, 
                criadoEm: new Date()
            };

            return await this.colecao.insertOne(novoUsuario);
        } catch (erro) {
            registrarErro('Usuario.inserir', erro);
            throw erro;
        }
    }

    async buscarPorEmail(emailPesquisa) {
        return await this.colecao.findOne({ email: emailPesquisa });
    }

    async listarTodos() {
        return await this.colecao.find({}).toArray();
    }

    async deletar(emailDeletar) {
        return await this.colecao.deleteOne({ email: emailDeletar });
    }
}

module.exports = Usuario;
