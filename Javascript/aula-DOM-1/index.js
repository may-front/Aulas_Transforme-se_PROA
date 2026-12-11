//Obter elemento HTML pelo ID
//document.getElementById("idDoElemento")
const elemento = document.getElementById("texto1");
//id é unico
// console.log(elemento);

//Obter elementos pela classe
//document.getElementsByClassName("classe")
const textos = document.getElementsByClassName("texts");
// console.log(textos);

//Obter elementos pelo nome da tag
//getElementsByTagName("tag")
const paragrafos = document.getElementsByTagName("p");
// console.log(paragrafos);

//Obter elementos com alta precisão
//querySelector("seletorCSS");
const seletor = document.querySelector("p");
// console.log(seletor);

//obter varios elementos com querySelectorAll
const elementosQuery = document.querySelectorAll(".texts");
// console.log(elementosQuery);

//Acessando elementos filhos
//children - traz um HTMLColection com elementos filhos

const div1 = document.querySelector(".div1");
// console.log(div1.children);
// console.log(div1.childNodes); //retorna uma nodelist

//InnerHTML - Permite modificar o HTML de elementos

// div1.innerHTML = "<p> Elemento criado </p>";
// div1.innerHTML += "<p> Elemento criado 2 </p>";

const paragrafo1 = document.getElementById("paragrafo");
//textContent
//Modifica o texto de determinado elemento
paragrafo1.textContent = "Mudando o texto";

// Definindo atributos

const elementoH2 = document.getElementsByTagName("h2");

elementoH2[0].setAttribute("class", "elementoNovo");
elementoH2[0].setAttribute("id", "ElementoH2");
elementoH2[0].removeAttribute("id");

console.log(elementoH2[0]);

// Obtendo valores dos atributos

console.log(div1.getAttribute("class"));
