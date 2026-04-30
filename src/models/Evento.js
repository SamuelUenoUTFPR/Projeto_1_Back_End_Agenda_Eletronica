const { pegarBanco } = require('../db/conexao');
const { registrarErro } = require('../utils/log');
const { ObjectId } = require('mongodb');

class Evento {
    constructor() {
        this.colecao = pegarBanco().collection('eventos');
    }

    async inserir(dados) {
        try {
            if (!dados.titulo || !dados.dataInicio || !dados.dataFim || !dados.criadorEmail) {
                throw new Error("Título, datas e email do criador são obrigatórios.");
            }

            const inicio = new Date(dados.dataInicio);
            const fim = new Date(dados.dataFim);

            if (fim < inicio) {
                throw new Error("A data final não pode ser antes da inicial.");
            }

            const novoEvento = {
                titulo: dados.titulo,
                descricao: dados.descricao || "",
                dataInicio: inicio,
                dataFim: fim,
                criadorEmail: dados.criadorEmail,
                criadoEm: new Date()
            };

            return await this.colecao.insertOne(novoEvento);
        } catch (erro) {
            registrarErro('Evento.inserir', erro);
            throw erro;
        }
    }

    async buscarPorCriador(email) {
        return await this.colecao.find({ criadorEmail: email }).toArray();
    }

    async deletar(idString) {
        return await this.colecao.deleteOne({ _id: new ObjectId(idString) });
    }
}

module.exports = Evento;
