let totalGeralSegundos = 0;

const mapaImagens = {
  "Molhadin": "Molhadin.png",
  "Porfavorzin": "Porfavorzin.png",
  "Asmei": "Asmei.png",
  "Miar": "Miar.png",
  "Enroladin": "Enroladin.png",
  "Pãozin": "Pãozin.png",
  "Linguinha": "Linguinha.png",
  "Cafezin": "Cafezin.png",
  "AAAAAAA": "AAAAAAA.png",
  "Fofin": "Fofin.png"
};

// tempo proporcional ao "preço"
const mapaTempos = {
  "Molhadin": 30,
  "Porfavorzin": 35,
  "Asmei": 40,
  "Miar": 45,
  "Enroladin": 50,
  "Pãozin": 55,
  "Linguinha": 60,
  "Cafezin": 65,
  "AAAAAAA": 70,
  "Fofin": 75
};

document.getElementById("produto").addEventListener("change", mostrarImagemSelecionada);

function mostrarImagemSelecionada() {
  const produtoSelecionado = document.getElementById("produto").value;
  const nomeProduto = produtoSelecionado.split("-")[0].trim();
  const nomeImagem = mapaImagens[nomeProduto];

  const divImagem = document.getElementById("imagem-produto-selecionado");

  if (nomeImagem) {
    divImagem.innerHTML = `<img src="assets/${nomeImagem}" alt="${nomeProduto}">`;
  } else {
    divImagem.innerHTML = "";
  }
}

function formatarTempo(segundos) {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return `${minutos}:${resto.toString().padStart(2, '0')} min`;
}

function adicionar() {
  const produtoSelecionado = document.getElementById("produto").value;
  const quantidade = parseInt(document.getElementById("quantidade").value);

  if (!produtoSelecionado || isNaN(quantidade) || quantidade <= 0) {
    alert("Selecione um produto e informe uma quantidade válida.");
    return;
  }

  const nomeProduto = produtoSelecionado.split(" -")[0].trim();
  const tempoUnitario = mapaTempos[nomeProduto];
  const tempoTotal = tempoUnitario * quantidade;
  const nomeImagem = mapaImagens[nomeProduto];

  const carrinho = document.getElementById("lista-produtos");

  carrinho.innerHTML += `
    <section class="carrinho__produtos__produto">
      <img src="assets/${nomeImagem}" alt="${nomeProduto}" style="width: 40px; vertical-align: middle; margin-right: 10px;">
      <span class="texto-azul">${quantidade}x</span> ${nomeProduto}
      <span class="texto-azul">${formatarTempo(tempoTotal)}</span>
    </section>
  `;

  totalGeralSegundos += tempoTotal;
  document.getElementById("valor-total").textContent = `🎙️ ${formatarTempo(totalGeralSegundos)} de áudio`;
  document.getElementById("quantidade").value = "1";
}

function limpar() {
  totalGeralSegundos = 0;
  document.getElementById("lista-produtos").innerHTML = "";
  document.getElementById("valor-total").textContent = `🎙️ 0:00 de áudio`;
  document.getElementById("quantidade").value = "";
  document.getElementById("imagem-produto-selecionado").innerHTML = "";
}

mostrarImagemSelecionada();
function finalizarCompra() {
  if (totalGeralSegundos === 0) {
    alert("Adicione pelo menos um meme para finalizar a compra.");
    return;
  }

  const confirmacao = document.getElementById("confirmacao-pagamento");
  const tempoPagamento = document.getElementById("tempo-pagamento");
  const mensagemFinal = document.getElementById("mensagem-final");

  confirmacao.style.display = "block";
  tempoPagamento.textContent = formatarTempo(totalGeralSegundos);
  mensagemFinal.innerHTML = ""; // limpa qualquer mensagem anterior
}

function confirmarAudio() {
  const mensagemFinal = document.getElementById("mensagem-final");
  mensagemFinal.innerHTML = `
    <p style="color: #1875E8; font-weight: bold;">✅ Obrigada.<br>Os memes foram liberados.<br>Sua voz agora faz parte do clube dos miados premium.</p>
  `;
}

function recusarAudio() {
  const mensagemFinal = document.getElementById("mensagem-final");
  mensagemFinal.innerHTML = `
    <p style="color: #aa0000; font-weight: bold;">😾 Você negou o pagamento.<br>Os memes retornaram ao abrigo.</p>
  `;
}