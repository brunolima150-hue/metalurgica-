// Pegar os botões e as telas
var botoesAba = document.querySelectorAll(".aba");
var telas = document.querySelectorAll(".tela");

// Função para trocar de tela
function trocarTela(nomeDaTela) {
  var i;

  // Esconder todas as telas
  for (i = 0; i < telas.length; i++) {
    telas[i].style.display = "none";
  }

  // Tirar a classe ativa de todas as abas
  for (i = 0; i < botoesAba.length; i++) {
    botoesAba[i].className = "aba";
  }

  // Mostrar a tela escolhida
  document.getElementById(nomeDaTela).style.display = "block";

  // Marcar a aba escolhida
  var aba = document.querySelector('[data-tela="' + nomeDaTela + '"]');
  if (aba) {
    aba.className = "aba ativa";
  }
}

// Trocar tela quando clicar nas abas
for (var i = 0; i < botoesAba.length; i++) {
  botoesAba[i].onclick = function () {
    var nome = this.getAttribute("data-tela");
    trocarTela(nome);
  };
}

// Botões que levam para outra tela
var botoes = document.querySelectorAll("[data-ir]");
for (var i = 0; i < botoes.length; i++) {
  botoes[i].onclick = function () {
    var nome = this.getAttribute("data-ir");
    trocarTela(nome);
  };
}

// Filtros dos cards
var caixaBusca = document.getElementById("busca");
var seletorSetor = document.getElementById("setor");
var cards = document.querySelectorAll(".card");
var botoesStatus = document.querySelectorAll(".status-filtro button");
var statusEscolhido = "todos";

function filtrarCards() {
  var texto = caixaBusca.value.toLowerCase();
  var setor = seletorSetor.value;

  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var nome = card.innerText.toLowerCase();
    var status = card.getAttribute("data-status");
    var setorDoCard = card.getAttribute("data-setor");

    var passouBusca = nome.indexOf(texto) != -1;
    var passouSetor = setor == "todos" || setor == setorDoCard;
    var passouStatus = statusEscolhido == "todos" || statusEscolhido == status;

    if (passouBusca && passouSetor && passouStatus) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  }
}

caixaBusca.onkeyup = filtrarCards;
seletorSetor.onchange = filtrarCards;

// Filtro por status
for (var i = 0; i < botoesStatus.length; i++) {
  botoesStatus[i].onclick = function () {
    for (var j = 0; j < botoesStatus.length; j++) {
      botoesStatus[j].className = "";
    }

    this.className = "selecionado";
    statusEscolhido = this.getAttribute("data-status");
    filtrarCards();
  };
}

// Botão limpar filtros
document.getElementById("limpar").onclick = function () {
  caixaBusca.value = "";
  seletorSetor.value = "todos";
  statusEscolhido = "todos";

  for (var i = 0; i < botoesStatus.length; i++) {
    botoesStatus[i].className = "";
  }

  botoesStatus[0].className = "selecionado";
  filtrarCards();
};

// Enviar ordem de serviço
var formularioOS = document.getElementById("form-os");
formularioOS.onsubmit = function (evento) {
  evento.preventDefault();
  alert("Ordem de serviço registrada!");
  formularioOS.reset();
};

// Publicar comunicado
var formularioMural = document.getElementById("form-mural");
formularioMural.onsubmit = function (evento) {
  evento.preventDefault();

  var titulo = formularioMural.querySelector("input").value;
  var texto = formularioMural.querySelector("textarea").value;

  var novoPost = document.createElement("article");
  novoPost.className = "post";
  novoPost.innerHTML = "<b>Comunicado da Planta</b><h3>" + titulo + "</h3><p>" + texto + "</p>";

  document.getElementById("posts").appendChild(novoPost);
  formularioMural.reset();
  alert("Comunicado publicado no mural!");
};