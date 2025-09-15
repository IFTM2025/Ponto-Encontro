// ===== CADASTRO MULTI-STEP =====
const steps = document.querySelectorAll(".step");
const formSteps = document.querySelectorAll(".form-step");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");

let currentStep = 0;

function showStep(step) {
  formSteps.forEach((f, i) => {
    f.classList.remove("active");
    steps[i].classList.remove("active");
    if (i === step) {
      f.classList.add("active");
      steps[i].classList.add("active");
    }
  });
}

nextBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep < formSteps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

prevBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

// Inicia mostrando o passo 0
showStep(currentStep);

// ===== BUSCA (simples, filtra texto nos títulos) =====
const searchInput = document.getElementById("search");
if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const filter = searchInput.value.toLowerCase();
    document.querySelectorAll(".item-card").forEach(card => {
      const title = card.querySelector("h3").textContent.toLowerCase();
      card.style.display = title.includes(filter) ? "flex" : "none";
    });
  });
}

// ===== RANKING (ordena automaticamente pelo número de itens) =====
const rankingTable = document.querySelector(".ranking-list tbody");
if (rankingTable) {
  let rows = Array.from(rankingTable.querySelectorAll("tr"));
  rows.sort((a, b) => {
    let valA = parseInt(a.cells[2].textContent);
    let valB = parseInt(b.cells[2].textContent);
    return valB - valA;
  });
  rows.forEach(row => rankingTable.appendChild(row));
}