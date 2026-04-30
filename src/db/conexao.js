const { MongoClient } = require('mongodb');
require('dotenv').config();

let banco = null;
let cliente = null;

async function conectar() {
    // Evita conectar várias vezes
    if (banco) return banco;

    try {
        cliente = new MongoClient(process.env.URL_BANCO);
        await cliente.connect();
        banco = cliente.db(process.env.NOME_BANCO);
        console.log("-> Conectado ao MongoDB com sucesso!");
        return banco;
    } catch (erro) {
        console.error("-> Erro ao conectar no banco:", erro);
        throw erro;
    }
}

function pegarBanco() {
    if (!banco) {
        throw new Error("O banco de dados não foi inicializado.");
    }
    return banco;
}

async function desconectar() {
    if (cliente) {
        await cliente.close();
        console.log("-> Conexão com o banco fechada.");
    }
}

module.exports = { conectar, pegarBanco, desconectar };
