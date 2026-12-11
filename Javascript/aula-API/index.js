const btnEnviar = document.querySelector("#btnEnviar");
console.log(btnEnviar);

btnEnviar.addEventListener("click", (evento) => {
  // pausar comportamento padrão de envio do formulário
  evento.preventDefault();
  viaCEP();
});

async function viaCEP() {
  const cep = document.querySelector("#cep");
  const resultado = document.querySelectorAll(".dados");
  console.log(resultado);

  try {
    const api = await fetch(`https://viacep.com.br/ws/${cep.value}/json/`);
    const dados = await api.json();

    resultado.forEach((elemento) => {
      elemento.textContent = "";
    });

    if (dados.erro) {
      resultado[0].textContent = "CEP não encontrado";
      return;
    }

    resultado[0].textContent = `Endereço: ${dados.logradouro}`;
    resultado[1].textContent = `Cep: ${dados.cep}`;
    resultado[2].textContent = `Bairro: ${dados.bairro}`;
    resultado[3].textContent = `Cidade: ${dados.localidade}`;
    resultado[4].textContent = `Estado: ${dados.estado}`;
    resultado[5].textContent = `Região: ${dados.regiao}`;
  } catch (error) {
    resultado[0].textContent = `Erro: ${error.message}`;
  }
}
