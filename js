document.getElementById("formCadastro").addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const git = document.getElementById("git").value.trim();

  if (!nome || !git) {
    document.getElementById("resultado").textContent = "Preencha todos os campos.";
    return;
  }

  // validação simples do link do GitHub
  try {
    const url = new URL(git);
    // opcional: checar se o hostname contém "github.com"
    if (!url.hostname.includes("github.com")) {
      document.getElementById("resultado").textContent = "Insira um link do GitHub válido (github.com).";
      return;
    }
  } catch (e) {
    document.getElementById("resultado").textContent = "URL inválida.";
    return;
  }

  document.getElementById("resultado").innerHTML =
    `Aluno cadastrado: <strong>${escapeHtml(nome)}</strong><br>GitHub: <a href="${escapeHtml(git)}" target="_blank" rel="noopener noreferrer">${escapeHtml(git)}</a>`;
});

// pequena função para escapar HTML e evitar injeção
function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
