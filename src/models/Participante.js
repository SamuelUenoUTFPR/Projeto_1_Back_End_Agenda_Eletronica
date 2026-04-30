const { pegarBanco } = require('../db/conexao');
const { registrarErro } = require('../utils/log');
const { ObjectId } = require('mongodb');

class Participante {
    constructor() {
        this.colecao = pegarBanco().collection('participantes');
    }

    async convidar(idEvento, emailConvidado) {
        try {
            if (!idEvento || !emailConvidado) {
                throw new Error("O id do evento e o email do convidado são obrigatórios.");
            }

            // Evita convidar a mesma pessoa duas vezes pro mesmo evento
            const jaConvidado = await this.colecao.findOne({
                idEvento: new ObjectId(idEvento),
                email: emailConvidado
            });

            if (jaConvidado) {
                throw new Error(`O usuário ${emailConvidado} já foi convidado para este evento.`);
            }

            const convite = {
                idEvento: new ObjectId(idEvento),
                email: emailConvidado,
                status: 'pendente' // Pode ser pendente, aceito ou recusado
            };

            return await this.colecao.insertOne(convite);
        } catch (erro) {
            registrarErro('Participante.convidar', erro);
            throw erro;
        }
    }

    async atualizarStatus(idEvento, email, novoStatus) {
        try {
            const statusPermitidos = ['pendente', 'aceito', 'recusado'];
            if (!statusPermitidos.includes(novoStatus)) {
                throw new Error(`Status inválido. Use apenas: ${statusPermitidos.join(', ')}`);
            }

            return await this.colecao.updateOne(
                { idEvento: new ObjectId(idEvento), email: email },
                { $set: { status: novoStatus } }
            );
        } catch (erro) {
            registrarErro('Participante.atualizarStatus', erro);
            throw erro;
        }
    }
}

module.exports = Participante;
