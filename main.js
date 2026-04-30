require('dotenv').config();
const { conectar, desconectar } = require('./src/db/conexao');
const Usuario = require('./src/models/Usuario');
const Evento = require('./src/models/Evento');
const Participante = require('./src/models/Participante');

async function executarProjeto() {
    try {
        await conectar();
        console.log("\n=== INICIANDO CASOS DE USO ===\n");

        // Instanciando as classes
        const usuarioModel = new Usuario();
        const eventoModel = new Evento();
        const participanteModel = new Participante();

        // 1. Limpeza rápida pra não acumular lixo no banco a cada execução
        await usuarioModel.colecao.deleteMany({});
        await eventoModel.colecao.deleteMany({});
        await participanteModel.colecao.deleteMany({});

        // 2. Inserindo Usuários
        console.log("-> Cadastrando usuários...");
        await usuarioModel.inserir({ nome: "Samuel", email: "samuel@teste.com", senha: "123" });
        await usuarioModel.inserir({ nome: "Rafael", email: "rafael@teste.com", senha: "abc" });
        console.log("Usuários criados!");

        // 3. Criando Evento
        console.log("\n-> Criando um evento...");
        const evento = await eventoModel.inserir({
            titulo: "Apresentação EC48B",
            dataInicio: "2026-05-15T19:00:00",
            dataFim: "2026-05-15T21:00:00",
            criadorEmail: "samuel@teste.com"
        });
        const idDoEvento = evento.insertedId;
        console.log(`Evento "Apresentação EC48B" criado com ID: ${idDoEvento}`);

        // 4. Convidando Participante
        console.log("\n-> Adicionando participantes...");
        await participanteModel.convidar(idDoEvento, "rafael@teste.com");
        console.log("Rafael foi convidado. Status: pendente.");

        // 5. Atualizando Status
        await participanteModel.atualizarStatus(idDoEvento, "rafael@teste.com", "aceito");
        console.log("Rafael aceitou o convite!");

        // 6. Testando os Erros e Logs (Conforme exigido pelo projeto)
        console.log("\n-> Forçando erros para testar a criação de logs...");
        
        try {
            // Erro 1: Inserir usuário sem senha
            await usuarioModel.inserir({ nome: "Usuario Incompleto", email: "falta@senha.com" });
        } catch (e) {
            console.log("Erro de validação capturado! (Olhe a pasta logs/)");
        }

        try {
            // Erro 2: Status que não existe
            await participanteModel.atualizarStatus(idDoEvento, "rafael@teste.com", "talvez");
        } catch (e) {
            console.log("Erro de status capturado! (Olhe a pasta logs/)");
        }

        console.log("\n=== EXECUÇÃO FINALIZADA COM SUCESSO ===");
    } catch (erroGeral) {
        console.error("Deu um erro fatal na execução:", erroGeral);
    } finally {
        await desconectar();
    }
}

executarProjeto();
