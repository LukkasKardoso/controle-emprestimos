
const API_USUARIOS = "/usuarios";

const formulario = document.getElementById("formUsuario");
const campoId = document.getElementById("usuarioId");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");

const tabela = document.getElementById("tabelaUsuarios");
const mensagemFormulario = document.getElementById("mensagemFormulario");
const mensagemTabela = document.getElementById("mensagemTabela");

const tituloFormulario = document.getElementById("tituloFormulario");
const botaoSalvar = document.getElementById("btnSalvar");
const botaoCancelar = document.getElementById("btnCancelar");

// Consulta os usuários na API
async function carregarUsuarios() {
    try {
        mensagemTabela.textContent = "";

        const resposta = await fetch(API_USUARIOS);

        if (!resposta.ok) {
            throw new Error("Não foi possível consultar os usuários.");
        }

        const usuarios = await resposta.json();

        tabela.innerHTML = "";

        if (usuarios.length === 0) {
            tabela.innerHTML = `
                <tr>
                    <td colspan="4">Nenhum usuário cadastrado.</td>
                </tr>
            `;
            return;
        }

        usuarios.forEach(usuario => {
            const linha = document.createElement("tr");

            const id = document.createElement("td");
            id.textContent = usuario.id;

            const nome = document.createElement("td");
            nome.textContent = usuario.nome ?? "";

            const email = document.createElement("td");
            email.textContent = usuario.email ?? "";

            const acoes = document.createElement("td");
            acoes.className = "actions-cell";

            const botaoEditar = document.createElement("button");
            botaoEditar.type = "button";
            botaoEditar.textContent = "Editar";
            botaoEditar.className = "table-button";
            botaoEditar.addEventListener("click", () => editarUsuario(usuario));

            const botaoExcluir = document.createElement("button");
            botaoExcluir.type = "button";
            botaoExcluir.textContent = "Excluir";
            botaoExcluir.className = "table-button delete-button";
            botaoExcluir.addEventListener("click", () => excluirUsuario(usuario.id));

            acoes.append(botaoEditar, botaoExcluir);

            linha.append(id, nome, email, acoes);
            tabela.appendChild(linha);
        });

    } catch (erro) {
        console.error(erro);
        tabela.innerHTML = `
            <tr>
                <td colspan="4">Erro ao carregar os usuários.</td>
            </tr>
        `;
    }
}

// Cadastra ou atualiza um usuário
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const id = campoId.value;

    const usuario = {
        nome: campoNome.value.trim(),
        email: campoEmail.value.trim()
    };

    if (!usuario.nome || !usuario.email) {
        mensagemFormulario.textContent = "Preencha todos os campos.";
        return;
    }

    const metodo = id ? "PUT" : "POST";
    const url = id ? `${API_USUARIOS}/${id}` : API_USUARIOS;

    try {
        botaoSalvar.disabled = true;
        mensagemFormulario.textContent = "Salvando informações...";

        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(usuario)
        });

        if (!resposta.ok) {
            throw new Error(`Erro ao salvar usuário: ${resposta.status}`);
        }

        mensagemFormulario.textContent = id
            ? "Usuário atualizado com sucesso!"
            : "Usuário cadastrado com sucesso!";

        limparFormulario();
        await carregarUsuarios();

    } catch (erro) {
        console.error(erro);
        mensagemFormulario.textContent =
            "Não foi possível salvar o usuário. Verifique a API.";
    } finally {
        botaoSalvar.disabled = false;
    }
});

// Preenche o formulário para edição
function editarUsuario(usuario) {
    campoId.value = usuario.id;
    campoNome.value = usuario.nome ?? "";
    campoEmail.value = usuario.email ?? "";

    tituloFormulario.textContent = "Editar usuário";
    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;

    mensagemFormulario.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Exclui um usuário
async function excluirUsuario(id) {
    const confirmar = confirm(
        `Deseja realmente excluir o usuário de ID ${id}?`
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API_USUARIOS}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error(`Erro ao excluir usuário: ${resposta.status}`);
        }

        mensagemTabela.textContent = "Usuário excluído com sucesso!";

        if (campoId.value === String(id)) {
            limparFormulario();
        }

        await carregarUsuarios();

    } catch (erro) {
        console.error(erro);
        mensagemTabela.textContent =
            "Não foi possível excluir o usuário. Verifique se existem empréstimos vinculados a ele.";
    }
}

// Limpa o formulário
function limparFormulario() {
    formulario.reset();
    campoId.value = "";

    tituloFormulario.textContent = "Novo usuário";
    botaoSalvar.textContent = "Cadastrar usuário";
    botaoCancelar.hidden = true;
}

// Cancela a edição
botaoCancelar.addEventListener("click", limparFormulario);

// Inicialização
document.addEventListener("DOMContentLoaded", carregarUsuarios);
