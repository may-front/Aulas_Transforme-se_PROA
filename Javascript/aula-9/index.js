let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// for(let i = 0; i < numeros.length; i++) {
//     console.log(numeros[i]);
// }
// FOR EACH
numeros.forEach((elemento) => {
  console.log(elemento);
});
// Para cada item, ele faz uma ação, mas não retorna nada

//MAP
numeros.map((elemento) => {
  console.log(elemento * 2);
});
//Retorna um novo array. nesse caso, pra cada numero
//ele vai multiplicar * 2 e retornar esse valor
const dobroNumeros = numeros.map((numeros) => numeros % 2 === 0);

//FILTER
let idades = [22, 34, 15, 16];
console.log(idades.filter((idade) => idade >= 18));
console.log(numeros.filter((numeros) => numero % 2 === 0));
//filtra elementos do array de acordo com uma condição imposta

// FIND
console.log(idades.find((idade) => 18));
// retorna o primeiro elemento que for verdadeiro

//REDUCE
let numeros2 = [1, 2, 3, 4, 5];

console.log(
  numeros2.reduce((acumulador, valorAtual) => {
    return acumulador + valorAtual;
  }, 0), //valor inicial
);
//reduz o array em um único valor
