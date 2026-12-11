//ARRAY: variavel que armazena diversos dados

let numeros = [1, 2, 3, 4, 5];
let nomes = ["Ana", "Maria", "João"];

console.log(numeros[0]);
//um array sempre inicia com o índice em 0

nomes[0] = "SMS";
//alterando o valor de um índice do array

console.log(nomes.lenght);
//.lenght retorna o tamanho do array

nomes.unshift("Ryan - Giovanni");
//adiciona valores no início do array
console.log(nomes);

//remove o primeiro valor do array
console.log(nomes.shift());

nomes.push("Gustavo");
//adiciona um valor ao final do array
nomes.pop();
//remove o último valor do array

console.log(nomes.includes("Ana"));
//checa se a informação citada existe dentro do array
//retorna true ou false

console.log(nomes.indexOf("Ana"));
//retorna o valor do indice
//retorna -1 se não encontrar

console.log(numeros.slice(0, 5));
//retorna um "recorte" de uma area especifica do array

for (let i = 0; i < nomes.length; i++) {
  console.log(nomes[i]);
}

//para mostrar todos os itens de um array
