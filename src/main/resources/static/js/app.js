
const API = {
    usuarios: "/usuarios",
    equipamentos: "/equipamentos",
    emprestimos: "/emprestimos",
    devolucoes: "/devolucoes"
};

// Busca os dados da API
async function buscarDados(endpoint) {
    try {
        const resposta = await fetch(endpoint);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        return await resposta.json();

    } catch (erro) {
        console.error(`Erro ao consultar ${endpoint}:`, erro);
        throw erro;
    }
}

// Atualiza os indicadores do Dashboard
async function carregarDashboard() {
    const status = document.getElementById("statusAPI");

    try {
        status.textContent = "Carregando informações...";

        const [
            usuarios,
            equipamentos,
            emprestimos,
            devolucoes
        ] = await Promise.all([
            buscarDados(API.usuarios),
            buscarDados(API.equipamentos),
            buscarDados(API.emprestimos),
            buscarDados(API.devolucoes)
        ]);

        document.getElementById("totalUsuarios").textContent =
            usuarios.length;

        document.getElementById("totalEquipamentos").textContent =
            equipamentos.length;

        document.getElementById("totalEmprestimos").textContent =
            emprestimos.length;

        document.getElementById("totalDevolucoes").textContent =
            devolucoes.length;

        status.textContent =
            "Informações atualizadas com sucesso!";

    } catch (erro) {
        status.textContent =
            "Não foi possível carregar os dados da API.";
    }
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    carregarDashboard();
});
