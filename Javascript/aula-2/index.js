// > - Maior
// < - Menor
// == - Igualdade
// === - Igualdade + tipo da variavel
//!= - Diferente
//!== - Diferença + tipo da variavel

let idade = Number(prompt("Digite sua idade: "));

// document.writeln(idade);

if (idade >= 18) {
  alert("Você é maior de idade");
}
//IF: condição verdadeira
// ELSE: caminho alternativo
else {
  alert("Você é menor de idade :(");
}

let diaDaSemana = prompt("Digite o dia da semana");

// toLowerCase: transforma tudo que eu digitar em letra minuscula
// toUpperCase: transforma tudo que eu digitar em letra maiscula
if (diaDaSemana.toLowerCase() == "segunda") {
  alert("Hoje é dia de Kahoot");
} else if (diaDaSemana.toLowerCase() == "terça") {
  alert("Hoje veremos Harry Potter");
} else if (diaDaSemana.toLowerCase() == "quarta") {
  alert("Hoje veremos laços de repetição");
} else {
  alert("Algo deu errado!");
}

let idade1 = prompt("Digite sua idade");

// condicao ? se for verdadeiro : se for falso
alert(idade1 > 18 ? "Maior de idade" : "Menor de idade");
// operador ternario
