/* CONTATO — validação do formulário */

const formContato = document.getElementById("form-contato");
const campoMensagem = document.getElementById("mensagem");
const sucessoContato = document.getElementById("sucesso-contato");

campoMensagem.addEventListener("input", () => {
  document.getElementById("contador-mensagem").textContent = campoMensagem.value.length;
});

formContato.addEventListener("submit", ev => {
  ev.preventDefault();
  limparErros(formContato);
  sucessoContato.classList.add("oculto");

  const email = document.getElementById("email");
  let ok = validarObrigatorios(formContato);
  if (email.value && !emailValido(email.value)) { marcarErro(email, "Informe um e-mail válido."); ok = false; }
  if (campoMensagem.value.trim() && campoMensagem.value.trim().length < 10) {
    marcarErro(campoMensagem, "Escreva pelo menos 10 caracteres."); ok = false;
  }
  if (!ok) return;

  // Protótipo: guarda a mensagem no navegador (em produção seria enviada ao servidor)
  const mensagens = lerLS(CHAVES.mensagens, []);
  mensagens.push({
    nome: document.getElementById("nome").value.trim(), email: email.value.trim(),
    assunto: document.getElementById("assunto").value, mensagem: campoMensagem.value.trim(), data: hojeISO()
  });
  salvarLS(CHAVES.mensagens, mensagens);

  formContato.reset();
  document.getElementById("contador-mensagem").textContent = "0";
  sucessoContato.classList.remove("oculto");
});
