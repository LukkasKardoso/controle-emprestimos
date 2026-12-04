
const API_DEVOLUCOES = "/devolucoes";
const API_USUARIOS = "/usuarios";
const API_EQUIPAMENTOS = "/equipamentos";

const formulario = document.getElementById("formDevolucao");
const campoId = document.getElementById("devolucaoId");
const campoUsuario = document.getElementById("usuario");
const campoEquipamento = document.getElementById("equipamento");
const campoData = document.getElementById("dataDevolucao");

const tabela = document.getElementById("tabelaDevolucoes");
const mensagemFormulario = document.getElementById("mensagemFormulario");
const mensagemTabela = document.getElementById("mensagemTabela");
const botaoSalvar = document.getElementById("botaoSalvar");
const botaoCancelar = document.getElementById("botaoCancelar");

// CARREGAR USUÁRIOS
async function carregarUsuarios() {
    const resposta = await fetch(API_USUARIOS);

    if (!resposta.ok) {
        throw new Error("Não foi possível carregar os usuários.");
    }

    const usuarios = await resposta.json();

    campoUsuario.replaceChildren();

    const opcaoInicial = document.createElement("option");
    opcaoInicial.value = "";
    opcaoInicial.textContent = "Selecione um usuário";
    campoUsuario.appendChild(opcaoInicial);

    usuarios.forEach(usuario => {
        const opcao = document.createElement("option");
        opcao.value = usuario.nome;
        opcao.textContent = usuario.nome;
        campoUsuario.appendChild(opcao);
    });
}

// CARREGAR EQUIPAMENTOS
async function carregarEquipamentos() {
    const resposta = await fetch(API_EQUIPAMENTOS);

    if (!resposta.ok) {
        throw new Error("Não foi possível carregar os equipamentos.");
    }

    const equipamentos = await resposta.json();

    campoEquipamento.replaceChildren();

    const opcaoInicial = document.createElement("option");
    opcaoInicial.value = "";
    opcaoInicial.textContent = "Selecione um equipamento";
    campoEquipamento.appendChild(opcaoInicial);

    equipamentos.forEach(equipamento => {
        const opcao = document.createElement("option");
        opcao.value = equipamento.nome;
        opcao.textContent = equipamento.nome;
        campoEquipamento.appendChild(opcao);
    });
}

// FORMATAR DATA
function formatarData(data) {
    if (!data) {
        return "-";
    }

    const partes = data.split("-");

    if (partes.length !== 3) {
        return data;
    }

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

// LISTAR DEVOLUÇÕES
async function carregarDevolucoes() {
    try {
        const resposta = await fetch(API_DEVOLUCOES);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar as devoluções.");
        }

        const devolucoes = await resposta.json();

        tabela.replaceChildren();

        if (devolucoes.length === 0) {
            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 5;
            coluna.textContent = "Nenhuma devolução registrada.";

            linha.appendChild(coluna);
            tabela.appendChild(linha);
            return;
        }

        devolucoes.forEach(devolucao => {
            const linha = document.createElement("tr");

            const colunaId = document.createElement("td");
            colunaId.textContent = devolucao.id;

            const colunaUsuario = document.createElement("td");
            colunaUsuario.textContent = devolucao.usuario || "-";

            const colunaEquipamento = document.createElement("td");
            colunaEquipamento.textContent = devolucao.equipamento || "-";

            const colunaData = document.createElement("td");
            colunaData.textContent = formatarData(devolucao.dataDevolucao);

            const colunaAcoes = document.createElement("td");
            colunaAcoes.classList.add("actions-cell");

            const botaoEditar = document.createElement("button");
            botaoEditar.type = "button";
            botaoEditar.textContent = "Editar";
            botaoEditar.classList.add("table-button");
            botaoEditar.addEventListener("click", () => editarDevolucao(devolucao));

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.classList.add("table-button", "delete-button");
            botaoExcluir.addEventListener("click", () => excluirDevolucao(devolucao.id));

            colunaAcoes.append(botaoEditar, botaoExcluir);

            linha.append(
                colunaId,
                colunaUsuario,
                colunaEquipamento,
                colunaData,
                colunaAcoes
            );

            tabela.appendChild(linha);
        });

    } catch (erro) {
        console.error(erro);
        mensagemTabela.textContent = erro.message;
    }
}

// CADASTRAR OU ATUALIZAR
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const id = campoId.value;

    const devolucao = {
        usuario: campoUsuario.value,
        equipamento: campoEquipamento.value,
        dataDevolucao: campoData.value
    };

    if (!devolucao.usuario || !devolucao.equipamento || !devolucao.dataDevolucao) {
        mensagemFormulario.textContent = "Preencha todos os campos.";
        return;
    }

    const metodo = id ? "PUT" : "POST";
    const url = id
        ? `${API_DEVOLUCOES}/${id}`
        : API_DEVOLUCOES;

    botaoSalvar.disabled = true;
    mensagemFormulario.textContent = "Salvando devolução...";

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(devolucao)
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível salvar a devolução.");
        }

        mensagemFormulario.textContent = id
            ? "Devolução atualizada com sucesso!"
            : "Devolução registrada com sucesso!";

        limparFormulario();
        await carregarDevolucoes();

    } catch (erro) {
        console.error(erro);
        mensagemFormulario.textContent = erro.message;

    } finally {
        botaoSalvar.disabled = false;
    }
});

// EDITAR DEVOLUÇÃO
function editarDevolucao(devolucao) {
    campoId.value = devolucao.id;
    campoUsuario.value = devolucao.usuario || "";
    campoEquipamento.value = devolucao.equipamento || "";
    campoData.value = devolucao.dataDevolucao || "";

    botaoSalvar.textContent = "Atualizar Devolução";
    mensagemFormulario.textContent = "Editando devolução.";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// EXCLUIR DEVOLUÇÃO
async function excluirDevolucao(id) {
    const confirmar = confirm(
        "Tem certeza de que deseja excluir esta devolução?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_DEVOLUCOES}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível excluir a devolução.");
        }

        mensagemTabela.textContent = "Devolução excluída com sucesso.";

        if (campoId.value === String(id)) {
            limparFormulario();
        }

        await carregarDevolucoes();

    } catch (erro) {
        console.error(erro);
        mensagemTabela.textContent = erro.message;
    }
}

// LIMPAR FORMULÁRIO
function limparFormulario() {
    formulario.reset();
    campoId.value = "";
    botaoSalvar.textContent = "Registrar Devolução";
}

// CANCELAR
botaoCancelar.addEventListener("click", () => {
    limparFormulario();
    mensagemFormulario.textContent = "";
});

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", async () => {
    try {
        await Promise.all([
            carregarUsuarios(),
            carregarEquipamentos()
        ]);

        await carregarDevolucoes();

    } catch (erro) {
        console.error(erro);
        mensagemFormulario.textContent = erro.message;
    }
});
