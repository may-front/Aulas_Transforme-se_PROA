// Criando elemento h1 com DOM
const titulo = document.createElement("h1");

// Adicionando conteúdo de texto para o elemento h1
titulo.textContent = "Este é um titulo criado com DOM";

// Adicionando uma classe ao elemento h1
titulo.setAttribute("class", "titulo");

// Adicionando o elemento ao body da página
document.body.appendChild(titulo);

// Selecionando elemento especifico pelo seletor CSS
let div = document.querySelector(".div1");

// childNodes
// Traz várias informações sobre o elemento em indices (NodeList)
console.log(div.childNodes);

// children
// Traz somente os elementos filhos (HTMLCollection)
console.log(div.children);

// Adicionando novo elemento </p> na DIV
div.innerHTML += "<p> paragrafo adicionado com DOM </p>";

// Adicionando nova classe ao elemento filho através do elemento pai
div.children[0].classList.add("blue");

//insert before
//adicionar um novo elemento ao elemento pai antes de um determinado elemento filho
const elementoPai = document.querySelector(".div1");

const elementoReferencia = document.querySelector(".texto");

const novoElemento = document.createElement("h1");
novoElemento.textContent = "Novo elemento criado";

elementoPai.insertBefore(novoElemento, elementoReferencia);
