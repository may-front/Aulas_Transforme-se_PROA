const input = document.querySelector("#nome");

//keyDown - quando o teclado é pressionado
input.addEventListener("keydown", (evento) => {
  console.log(evento.key);
  if (evento.key == "a") {
    alert("Pressionou a tecla A");
  }
});

// keyUp - quando a tecla "sobe" após ser pressionada
input.addEventListener("keyup", (evento) => {
  console.log(`A tecla ${evento.key} foi pressionada`);
});
