const searchInput = document.getElementById("search");
const cards = document.querySelectorAll("#psychologist-grid .card");

searchInput?.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(value) ? "block" : "none";
  });
});

console.log("Filtro de psicólogos ativo");
