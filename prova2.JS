// 1. Solicitação de dados ao usuário
const idadeInput = prompt("Digite a sua idade:");
const statusRegistro = prompt("Digite seu status (registrado / não registrado):").toLowerCase();

// Conversão da idade para número
const idade = parseInt(idadeInput);

// 2. Operador Ternário para determinar a maioridade
const categoriaIdade = idade >= 18 ? "maior de idade" : "menor de idade";

// 3. Estrutura Switch para o status de registro
let mensagemStatus;
switch (statusRegistro) {
    case "registrado":
        mensagemStatus = "Bem-vindo(a) de volta!";
        break;
    case "não registrado":
        mensagemStatus = "Por favor, complete seu registro para continuar.";
        break;
    default:
        mensagemStatus = "Status desconhecido.";
}

// 4. Lógica com Operadores Lógicos para nível de acesso
let mensagemAcesso;
const ehMaior = idade >= 18;
const estaRegistrado = statusRegistro === "registrado";

// Verifica se é maior de idade E registrado
if (ehMaior && estaRegistrado) {
    mensagemAcesso = "Acesso completo liberado.";
} 
// Verifica se é menor de idade OU não está registrado
else if (!ehMaior || !estaRegistrado) {
    mensagemAcesso = "Acesso limitado.";
}

// 5. Exibição dos resultados
console.log(`--- Resumo do Usuário ---`);
console.log(`Idade: ${idade} (${categoriaIdade})`);
console.log(`Status: ${mensagemStatus}`);
console.log(`Nível de Sistema: ${mensagemAcesso}`);

// Exibição visual para o usuário
alert(`${mensagemStatus}\nVocê é ${categoriaIdade}.\nNível de Acesso: ${mensagemAcesso}`);