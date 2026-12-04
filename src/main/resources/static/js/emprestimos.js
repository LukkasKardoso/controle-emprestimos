
const API_EMPRESTIMOS = "/emprestimos";
const API_USUARIOS = "/usuarios";
const API_EQUIPAMENTOS = "/equipamentos";

const formulario = document.getElementById("formEmprestimo");
const campoId = document.getElementById("emprestimoId");
const campoUsuario = document.getElementById("usuario");
const campoEquipamento = document.getElementById("equipamento");
const campoData = document.getElementById("dataEmprestimo");

const tabela = document.getElementById("tabelaEmprestimos");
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

// LISTAR EMPRÉSTIMOS
async function carregarEmprestimos() {
    try {
        const resposta = await fetch(API_EMPRESTIMOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível carregar os empréstimos.");
        }

        const emprestimos = await resposta.json();

        tabela.replaceChildren();

        if (emprestimos.length === 0) {
            const linha = document.createElement("tr");
            const coluna = document.createElement("td");

            coluna.colSpan = 5;
            coluna.textContent = "Nenhum empréstimo registrado.";

            linha.appendChild(coluna);
            tabela.appendChild(linha);
            return;
        }

        emprestimos.forEach(emprestimo => {
            const linha = document.createElement("tr");

            const colunaId = document.createElement("td");
            colunaId.textContent = emprestimo.id;

            const colunaUsuario = document.createElement("td");
            colunaUsuario.textContent = emprestimo.usuario || "-";

            const colunaEquipamento = document.createElement("td");
            colunaEquipamento.textContent = emprestimo.equipamento || "-";

            const colunaData = document.createElement("td");
            colunaData.textContent = formatarData(emprestimo.dataEmprestimo);

            const colunaAcoes = document.createElement("td");
            colunaAcoes.classList.add("actions-cell");

            const botaoEditar = document.createElement("button");
            botaoEditar.type = "button";
            botaoEditar.textContent = "Editar";
            botaoEditar.classList.add("table-button");
            botaoEditar.addEventListener("click", () => editarEmprestimo(emprestimo));

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.classList.add("table-button", "delete-button");
            botaoExcluir.addEventListener("click", () => excluirEmprestimo(emprestimo.id));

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

    const emprestimo = {
        usuario: campoUsuario.value,
        equipamento: campoEquipamento.value,
        dataEmprestimo: campoData.value
    };

    if (!emprestimo.usuario || !emprestimo.equipamento || !emprestimo.dataEmprestimo) {
        mensagemFormulario.textContent = "Preencha todos os campos.";
        return;
    }

    const metodo = id ? "PUT" : "POST";
    const url = id
        ? `${API_EMPRESTIMOS}/${id}`
        : API_EMPRESTIMOS;

    botaoSalvar.disabled = true;
    mensagemFormulario.textContent = "Salvando empréstimo...";

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(emprestimo)
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível salvar o empréstimo.");
        }

        mensagemFormulario.textContent = id
            ? "Empréstimo atualizado com sucesso!"
            : "Empréstimo registrado com sucesso!";

        limparFormulario();
        await carregarEmprestimos();

    } catch (erro) {
        console.error(erro);
        mensagemFormulario.textContent = erro.message;

    } finally {
        botaoSalvar.disabled = false;
    }
});

// EDITAR EMPRÉSTIMO
function editarEmprestimo(emprestimo) {
    campoId.value = emprestimo.id;
    campoUsuario.value = emprestimo.usuario || "";
    campoEquipamento.value = emprestimo.equipamento || "";
    campoData.value = emprestimo.dataEmprestimo || "";

    botaoSalvar.textContent = "Atualizar Empréstimo";
    mensagemFormulario.textContent = "Editando empréstimo.";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// EXCLUIR EMPRÉSTIMO
async function excluirEmprestimo(id) {
    const confirmar = confirm(
        "Tem certeza de que deseja excluir este empréstimo?"
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_EMPRESTIMOS}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Não foi possível excluir o empréstimo.");
        }

        mensagemTabela.textContent = "Empréstimo excluído com sucesso.";

        if (campoId.value === String(id)) {
            limparFormulario();
        }

        await carregarEmprestimos();

    } catch (erro) {
        console.error(erro);
        mensagemTabela.textContent = erro.message;
    }
}

// LIMPAR FORMULÁRIO
function limparFormulario() {
    formulario.reset();
    campoId.value = "";
    botaoSalvar.textContent = "Registrar Empréstimo";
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

        await carregarEmprestimos();

    } catch (erro) {
        console.error(erro);
        mensagemFormulario.textContent = erro.message;
    }
});
