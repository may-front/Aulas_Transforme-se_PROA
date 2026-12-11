const divs = document.querySelectorAll(".caixa");

//mouseOver - mouse no elemento

divs[0].addEventListener("mouseover", () => {
  divs[0].style.backgroundColor = "red";
  divs[0].textContent = "Mouse entrou no elemento";
});

//mouseOut - quando o mouse sai do elemento
divs[1].addEventListener("mouseover", () => {
  divs[1].style.backgroundColor = "gray";
  divs[1].textContent = "Mouse saiu do elemento";
});

//mouseDown - quando o cursor for clicado
divs[2].addEventListener("mousedown", () => {
  divs[2].style.backgroundColor = "orange";
  divs[2].textContent = "Clique detectado";
});

//mouseUp - quando o cursor volta pra cima ao ser clicado
divs[3].addEventListener("mouseup", () => {
  divs[3].style.backgroundColor = "yellow";
  divs[3].textContent = "Mouse subiu até ser clicado";
});

//mouseUp - quando o cursor volta pra cima ao ser clicado
divs[3].addEventListener("mouseup", () => {
  divs[3].style.backgroundColor = "yellow";
  divs[3].textContent = "Mouse subiu até ser clicado";
});

// mouseMove - quando o mouse se move dentro do elemento
divs[4].addEventListener("mousemove", () => {
  divs[4].style.backgroundColor = "green";
  divs[4].textContent = "Mouse se moveu no elemento";
});
