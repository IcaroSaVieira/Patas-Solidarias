const trilho = document.getElementById("Anuncios");
const passo = 320;
let ongSelecionada = "";
let cadastroUsuario = false;

const form = document.getElementById("formCadastroPet");
const lista = document.getElementById("Anuncios");

function mostrarTela(idTela) {
    document.getElementById("secHome").style.display = "none";
    document.getElementById("secContato").style.display = "none";
    document.getElementById("secCadastroPet").style.display = "none";
    document.getElementById("secVerMais").style.display = "none";
    document.getElementById("secCadUsuario").style.display = "none";

    const alvo = document.getElementById(idTela);
    if (idTela === "secCadastroPet" || idTela === "secCadUsuario") {
        alvo.style.display = "flex";
    } else {
        alvo.style.display = "block";
    }
}

document.getElementById("esqBTN").addEventListener("click", function () {
    trilho.scrollBy({ left: -passo, behavior: "smooth" });
});

document.getElementById("dirtBTN").addEventListener("click", function () {
    trilho.scrollBy({ left: passo, behavior: "smooth" });
});

function Contatos() {
    mostrarTela("secContato");
}

function abrirCadastroONG(nomeOng) {
    ongSelecionada = nomeOng;
    const textoOng = document.getElementById("ongSelecionadaTexto");
    if (textoOng) {
        textoOng.textContent = "ONG selecionada: " + nomeOng;
    }
    mostrarTela("secCadastroPet");
}

function FundacaoLar() {
    abrirCadastroONG("Fundação Lar Peludo");
}

function home() {
    mostrarTela("secHome");
}

form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.getElementById("nomePet").value.trim();
    const idade = document.getElementById("idadePet").value.trim();
    const raca = document.getElementById("racaPet").value.trim();
    const descricao = document.getElementById("descricaoPet").value.trim();
    const inputFoto = document.getElementById("fotoPet");
    const arquivo = inputFoto.files[0];

    const imagemUrl = arquivo ? URL.createObjectURL(arquivo) : "gato.jpg";

    const novoPet = {
        nome: nome,
        idade: idade,
        raca: raca,
        descricao: descricao,
        imagem: imagemUrl,
        ong: ongSelecionada
    };
    console.log(novoPet);

    const card = document.createElement("div");
    card.className = "bloco1";

    const img = document.createElement("img");
    img.src = novoPet.imagem;
    img.alt = novoPet.nome;
    img.width = 150;
    img.height = 135;
    img.className = "imgPet";

    const titulo = document.createElement("p");
    titulo.textContent = novoPet.nome;

    card.appendChild(img);
    card.appendChild(titulo);

    lista.prepend(card);
    form.reset();
    mostrarTela("secHome");
});
function perfil() {
    if (cadastroUsuario === false) {
        mostrarTela("secCadUsuario");
    }else{
        mostrarTela("secPerfil");
    }
}
document.getElementById("btnCadastrarU").addEventListener("click", function () {
    const nome = document.getElementById("nomeUsuario").value;
    const email = document.getElementById("emailUsuario").value;
    const cpf = document.getElementById("cpfUsuario").value;
    const senha = document.getElementById("senhaUsuario").value;
    const confirmarSenha = document.getElementById("confirmarSenhaUsuario").value;
    if (nome === "" || email === "" || cpf === "" || senha === "" || confirmarSenha === "") {
        alert("Por favor, preencha todos os campos.");
    }else if (senha !== confirmarSenha) {
        alert("As senhas não coincidem.");
    }else{
        alert("Cadastro realizado com sucesso!");
        cadastroUsuario = true;
        mostrarTela("secHome");
        document.getElementById("perfilNome").textContent = "Nome: " + nome;
        document.getElementById("perfilEmail").textContent = "Email: " + email;
        document.getElementById("perfilCPF").textContent = "CPF: " + cpf;
    }
})
