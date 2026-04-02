const descricao = document.querySelector('#descricao');
const valor = document.querySelector('#valor');
const tipo = document.querySelector('#tipo');
const botao = document.querySelector('#botao');
const saldoElemento = document.querySelector('#saldo');
const lista = document.querySelector('#lista');
const erro = document.querySelector('#erro');

let seuArray = [];

const dadosSalvos = localStorage.getItem("dados");

if (dadosSalvos) {
  seuArray = JSON.parse(dadosSalvos);
}

function salvarDados() {
  localStorage.setItem("dados", JSON.stringify(seuArray));
}

function atualizarSaldo() {
  let saldo = 0;
   
  seuArray.forEach(function(item) {
    if (item.tipo === "entrada") {
      saldo += Number(item.valor);
    } else {
      saldo -= Number(item.valor);
    }
    if (saldo > 0) {
    saldoElemento.style.color = "green"
   } else if (saldo < 0){
    saldoElemento.style.color = "red"
   } else {
    saldoElemento.style.color = "white"
   }
  });

  saldoElemento.innerText = "Saldo: R$ " + saldo;
}

function criarItemNaTela(itemObj) {
  const item = document.createElement('li');

  const botaoDeletar = document.createElement('button');
  botaoDeletar.innerText = "X";

  item.innerText =
    itemObj.descricao + " - R$ " + itemObj.valor + " (" + itemObj.tipo + ")";

  item.appendChild(botaoDeletar);
  lista.appendChild(item);

  botaoDeletar.addEventListener('click', function() {
    const index = seuArray.indexOf(itemObj);
    seuArray.splice(index, 1);

    item.remove();

    salvarDados();
    atualizarSaldo();
  });
}

seuArray.forEach(function(item) {
  criarItemNaTela(item);
});

atualizarSaldo();

botao.addEventListener('click', function() {
  const desc = descricao.value;
  const val = valor.value;
  const tipoSelecionado = tipo.value;

  if (desc === "" || val === "") {
    erro.innerText = "preencha todos os campos!"
    erro.style.display = "block"
    return
  }

  erro.style.display = "none"

  const novoItem = {
    descricao: desc,
    valor: val,
    tipo: tipoSelecionado
  };

  seuArray.push(novoItem)

  criarItemNaTela(novoItem);

  salvarDados();

  atualizarSaldo();

  descricao.value = "";
  valor.value = "";
});