//FUNÇÃO: Bloco de codigo que vai executar algo

function olaMundo() {
  alert("Hello World");
}

function saudacao(nome) {
  alert("Olá " + nome);
}

function somar(numero1, numero2) {
  return numero1 + numero2;
}

function mostrarResultado() {
  let argumento1 = Number(prompt("Digite o número 1: "));
  let argumento2 = Number(prompt("Digite o número 2: "));
  alert("Soma: " + somar(argumento1, argumento2));
}

function subtrair(numero1, numero2) {
  return numero1 - numero2;
}
function resultadoSub() {
  let arg1 = Number(prompt("Digite o número 1: "));
  let arg2 = Number(prompt("Digite o número 2"));
  alert("Subtração: " + subtrair(arg1, arg2));
}
