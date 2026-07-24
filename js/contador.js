function animarContador(elementId, valorFinal, prefixo = "", sufixo = "", duracao = 2) {
  const elemento = document.getElementById(elementId);
  const strongEl = elemento.querySelector("strong");
  const contador = { valor: 0 }

  gsap.to(contador, {
    valor: valorFinal,
    duration: duracao,
    ease: "power1.out",
    onUpdate: () => {
      strongEl.textContent = prefixo + Math.floor(contador.valor) + sufixo;
    },
  });
}

animarContador("pacienteNumber", 2000, "+", "", 2);
animarContador("experienciaNumber", 10, "", "+", 2);
animarContador("satisfacaoNumber", 98, "", "%", 2);