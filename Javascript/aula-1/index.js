let nome = prompt("Qual é o seu nome?");
// na variavel vai ficar a resposta da caixa de prompt
// valor dinâmico
let idade = Number(prompt("Qual sua idade?"));
// conversão de tipo NECESSARIA pra receber prompt de numeros

alert(typeof nome);
alert(typeof idade);
alert("O seu nome é " + nome + " e sua idade é " + idade);
// todo dado passado no prompt é salvo como STRING

const idade2 = "25";
// CONSTANTE não muda.
let numero1 = Number(prompt("Digite um número"));
let numero2 = Number(prompt("Digite outro número"));
alert("A soma é igual a " + numero1 + numero2);
