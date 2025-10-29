// Função para expandir/ocultar texto completo ao clicar em "Ler mais"
document.querySelectorAll(".read-more").forEach((button) => {
  button.addEventListener("click", () => {
    const fullText = button.previousElementSibling;

    if (fullText.style.display === "block") {
      fullText.style.display = "none";
      button.textContent = "Ler mais";
    } else {
      fullText.style.display = "block";
      button.textContent = "Mostrar menos";
    }
  });
});
