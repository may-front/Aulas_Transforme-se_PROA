const form = document.querySelector("#formulario");
const input = document.getElementById("nome");
const div = document.querySelector("#log");

//eventos de formulario

//focus
//quando eu entro em algum elemento input

input.addEventListener("focus", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Entrou no input";
  div.appendChild(p);
});

//blur
//Quando eu saio do input
input.addEventListener("blur", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Saiu do input";
  div.appendChild(p);
});

//change
//Quando eu mudo o conteúdo do input
input.addEventListener("change", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Mudei o conteúdo do input";
  div.appendChild(p);
});

//select
//Quando eu seleciono algum conteúdo dentro do input
input.addEventListener("select", (evento) => {
  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Selecionei o conteúdo do input";
  div.appendChild(p);
});

//submit
//Quando eu envio o formulário
form.addEventListener("submit", (evento) => {
  //bloquear comportamento padrão do formulário
  evento.preventDefault();

  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Formulário enviado!";
  div.appendChild(p);
});

//reset
//Quando eu limpo o formulário
form.addEventListener("reset", (evento) => {
  //bloquear comportamento padrão do formulário
  evento.preventDefault();

  console.log(evento.type);
  const p = document.createElement("p");
  p.textContent = "Input limpo!";
  div.appendChild(p);
});
