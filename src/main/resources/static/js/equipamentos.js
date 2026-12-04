
const API_EQUIPAMENTOS = "/equipamentos";

const formulario = document.getElementById("formEquipamento");
const campoId = document.getElementById("equipamentoId");
const campoNome = document.getElementById("nome");
const campoDescricao = document.getElementById("descricao");
const tabela = document.getElementById("tabelaEquipamentos");
const mensagemFormulario = document.getElementById("mensagemFormulario");
const mensagemTabela = document.getElementById("mensagemTabela");
const botaoSalvar = document.getElementById("botaoSalvar");
const botaoCancelar = document.getElementById("botaoCancelar");

// LISTAR EQUIPAMENTOS
async function carregarEquipamentos() {
    try {
        const resposta = await fetch(API_EQUIPAMENTOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os equipamentos.");
        }

        const equipamentos = await resposta.json();

        tabela.replaceChildren();

        if (equipamentos.length === 0) {
            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 4;
            coluna.textContent = "Nenhum equipamento cadastrado.";

            linha.appendChild(coluna);
            tabela.appendChild(linha);
            return;
        }

        equipamentos.forEach(equipamento => {
            const linha = document.createElement("tr");

            const colunaId = document.createElement("td");
            colunaId.textContent = equipamento.id;

            const colunaNome = document.createElement("td");
            colunaNome.textContent = equipamento.nome;

            const colunaDescricao = document.createElement("td");
            colunaDescricao.textContent = equipamento.descricao || "-";

            const colunaAcoes = document.createElement("td");
            colunaAcoes.classList.add("actions-cell");

            const botaoEditar = document.createElement("button");
            botaoEditar.textContent = "Editar";
            botaoEditar.classList.add("table-button");
            botaoEditar.type = "button";
            botaoEditar.addEventListener("click", () => editarEquipamento(equipamento));

            const botaoExcluir = document.createElement("button");
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.classList.add("table-button", "delete-button");
            botaoExcluir.type = "button";
            botaoExcluir.addEventListener("click", () => excluirEquipamento(equipamento.id));

            colunaAcoes.append(botaoEditar, botaoExcluir);

            linha.append(
                colunaId,
                colunaNome,
                colunaDescricao,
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

    const equipamento = {
        nome: campoNome.value.trim(),
        descricao: campoDescricao.value.trim()
    };

    if (!equipamento.nome || !equipamento.descricao) {
        mensagemFormulario.textContent = "Preencha todos os campos.";
        return;
    }

    const metodo = id ? "PUT" : "POST";
    const url = id
        ? `${API_EQUIPAMENTOS}/${id}`
        : API_EQUIPAMENTOS;

    botaoSalvar.disabled = true;
    mensagemFormulario.textContent = "Salvando equipamento...";

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(equipamento)
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível salvar o equipamento.");
        }

        mensagemFormulario.textContent = id
            ? "Equipamento atualizado com sucesso!"
            : "Equipamento cadastrado com sucesso!";

        limparFormulario();
        await carregarEquipamentos();

    } catch (erro) {
        console.error(erro);
        mensagemFormulario.textContent = erro.message;

    } finally {
        botaoSalvar.disabled = false;
    }
});

// EDITAR EQUIPAMENTO
function editarEquipamento(equipamento) {
    campoId.value = equipamento.id;
    campoNome.value = equipamento.nome;
    campoDescricao.value = equipamento.descricao || "";

    botaoSalvar.textContent = "Atualizar Equipamento";
    mensagemFormulario.textContent = "Editando equipamento.";

    campoNome.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// EXCLUIR EQUIPAMENTO
async function excluirEquipamento(id) {
    const confirmar = confirm(
        "Tem certeza de que deseja excluir este equipamento?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_EQUIPAMENTOS}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível excluir o equipamento.");
        }

        mensagemTabela.textContent = "Equipamento excluído com sucesso.";

        if (campoId.value === String(id)) {
            limparFormulario();
        }

        await carregarEquipamentos();

    } catch (erro) {
        console.error(erro);
        mensagemTabela.textContent = erro.message;
    }
}

// LIMPAR FORMULÁRIO
function limparFormulario() {
    formulario.reset();
    campoId.value = "";
    botaoSalvar.textContent = "Salvar Equipamento";
}

// CANCELAR EDIÇÃO
botaoCancelar.addEventListener("click", () => {
    limparFormulario();
    mensagemFormulario.textContent = "";
});

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", carregarEquipamentos);
