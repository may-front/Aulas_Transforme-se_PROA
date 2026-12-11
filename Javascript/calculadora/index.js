const teclas = document.querySelectorAll(".teclaF");
const operadoresEspeciais = document.querySelectorAll(".especial");
const valor = document.getElementById("valor");
const operadores = document.querySelectorAll(".operador");
const btnResultado = document.getElementById("btnResultado");
const btnLimpar = document.querySelector("#btnClear");
const btnDeletar = document.getElementById("btnDelete");

// Botão deletar
btnDeletar.addEventListener("click", () => {
  if (valor.innerHTML === "" || valor.innerHTML.includes("inválida")) {
    valor.innerHTML = "0";
  }

  valor.innerHTML = valor.innerHTML.slice(0, -1);

  if (valor.innerHTML === "") {
    valor.innerHTML = "0";
  }
});

btnLimpar.addEventListener("click", () => {
  valor.innerHTML = "0";
});
operadoresEspeciais.forEach((elemento) => {
  //quando o mouse entra
  elemento.addEventListener("mouseover", (evento) => {
    evento.target.style.backgroundColor = "orange";
    evento.target.style.color = "#ffff";
    evento.target.style.border = "2px solid grey";
    evento.target.style.transition = "all 0.3s ease";
  });

  //quando o mouse sai
  elemento.addEventListener("mouseleave", (evento) => {
    evento.target.style.backgroundColor = "#fff";
    evento.target.style.color = "#000";
  });
});

teclas.forEach((elemento) => {
  // Escutador de evento
  elemento.addEventListener("mouseover", (evento) => {
    // evento.target = traz o elemento que disparou o evento

    evento.target.style.backgroundColor = "#000";
    evento.target.style.color = "#fff";
    evento.target.style.border = "2px solid grey";
    evento.target.style.cursor = "pointer";
    evento.target.style.transition = "all 0.3s ease";
  });

  elemento.addEventListener("mouseleave", (evento) => {
    evento.target.style.backgroundColor = "#fff";
    evento.target.style.color = "#000";
  });
});

// Teclas numéricas

teclas.forEach((elemento) => {
  elemento.addEventListener("click", (evento) => {
    if (valor.innerHTML == "0") {
      valor.innerHTML = "";
    } else if (valor.innerHTML == ".") {
      valor.innerHTML = "0.";
    }
    valor.innerHTML += evento.target.innerHTML;
  });
});

operadores.forEach((elemento) => {
  elemento.addEventListener("click", (evento) => {
    valor.innerHTML += evento.target.innerHTML;
  });
});

btnResultado.addEventListener("click", () => {
  try {
    const resultado = eval(valor.innerHTML);
    valor.innerHTML = resultado;
  } catch (erro) {
    valor.innerHTML = "Operação inválida.";
    throw new TypeError("Algo deu errado com a operação! Tente novamente!");
  }
});
