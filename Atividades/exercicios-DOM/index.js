function atv1() {
  let titulo = document.createElement("h1");
  titulo.setAttribute("id", "titulo");
  titulo.textContent = "Olá, Visitante";
  document.body.appendChild(titulo);
}
// atv1();

function atv2() {
  let paragrafo = document.createElement("p");
  paragrafo.textContent = "Aviso importante!";
  paragrafo.style.color = "red";
  paragrafo.style.fontSize = "24px";
  document.body.appendChild(paragrafo);
}

// atv2();

function atv3() {
  let imagem = document.createElement("img");
  imagem.setAttribute(
    "src",
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjl1NmlUG56w_LV6yLodgkXVKgQZ6aEBqvzRgBNvwNiAwisK0f_r0eRDvkgWY3pYDFUYvTSdrbjhs6XOVO91utKL-6f71rGfaTsOJJvw_FGyYXbnTsrCIWS9O_D9KtKgDntTYJOHvOBDaS0/s1600/DSC_8864.jpg",
  );
  document.body.append(imagem);
}

// atv3();

function atv4() {
  let div = document.createElement("div");
  div.textContent = "Modo escuro ativado";
  div.style.color = "#fff";
  div.style.backgroundColor = "#000";

  document.body.appendChild(div);
}

// atv4();

function atv5() {
  let compras = ["Maça", "Banana", "Uva"];
  const lista = document.createElement("ul");
  document.body.appendChild(lista);
  compras.forEach((elemento) => {
    const li = document.createElement("li");
    li.textContent = elemento;
    lista.appendChild(li);
  });
}

// atv5();

function atv6() {
  let produto = { nome: "Tênis", preco: 200 };
  let div = document.createElement("id", "vitrine");
  div.innerHTML = `<h2> ${produto.nome} </h2> <p> ${produto.preco} </p>`;
  document.body.appendChild(div);
}
// atv6();

function atv7() {
  const div = document.createElement("div");
  div.setAttribute("id", "propaganda");

  div.textContent = "Compre agora!";
  document.body.appendChild(div);

  const removerDiv = document.getElementById("propaganda");
  removerDiv.remove();
}

//atv7();

function atv8() {
  for (let i = 0; i < 3; i++) {
    const paragrafo = document.createElement("p");
    paragrafo.setAttribute("class", "segredo");
    paragrafo.textContent = "Senha123";
    document.body.appendChild(paragrafo);
  }

  const paragrafos = document.querySelectorAll(".segredo");

  paragrafos.forEach((elemento) => {
    elemento.textContent = "*****";
  });
}

// atv8();
