const h1 = document.getElementById("texto1");

h1.style.color = "purple";
h1.style.border = "1px solid black";
h1.style.backgroundColor = "#f2f2f2";

const h12 = document.getElementById("texto2");

h12.classList.add("red");
// h12.classList.remove("red");

//

const h2 = document.querySelector("#texto3");
h2.setAttribute("style", "color: red; background-color: blue;");

//Criando elementos

const div = document.createElement("div");
div.innerHTML = "Div criada pelo JS"; //criado na memória
div.style.backgroundColor = "red";
div.style.color = "#fff";
div.style.width = "200px";
div.style.height = "200px";

// document.body.appendChild(div);

// document.body.appendChild(body);
