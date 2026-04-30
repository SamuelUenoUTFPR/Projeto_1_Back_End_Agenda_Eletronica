const fs = require('fs');
const path = require('path');

// Salva os erros num arquivo txt simples para avaliação
function registrarErro(local, erro) {
    const pastaLogs = path.join(__dirname, '../../logs');
    
    if (!fs.existsSync(pastaLogs)) {
        fs.mkdirSync(pastaLogs);
    }

    const dataHoje = new Date().toISOString().split('T')[0];
    const caminhoArquivo = path.join(pastaLogs, `erros-${dataHoje}.log`);

    const momento = new Date().toLocaleString('pt-BR');
    const mensagem = `[${momento}] ERRO em ${local}: ${erro.message}\n`;

    // Grava no arquivo
    fs.appendFileSync(caminhoArquivo, mensagem);
}

module.exports = { registrarErro };
