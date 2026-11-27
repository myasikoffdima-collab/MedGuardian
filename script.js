const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3000);
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(btn.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-demo]").forEach(btn => {
  btn.addEventListener("click", () => {
    showToast(btn.dataset.demo);
  });
});

// Поиск по картотеке пациентов
const patientSearch = document.querySelector("#patientSearch");
const clearSearch = document.querySelector("#clearSearch");
const patientCards = document.querySelectorAll(".patient-card");
const noResultsMessage = document.querySelector("#noResultsMessage");

function filterPatients() {
  if (!patientSearch) return;
  const query = patientSearch.value.trim().toLowerCase();
  let visibleCount = 0;

  patientCards.forEach(card => {
    const text = (card.dataset.search + " " + card.textContent).toLowerCase();
    const match = text.includes(query);
    card.classList.toggle("hidden", !match);
    if (match) visibleCount++;
  });

  if (noResultsMessage) {
    noResultsMessage.classList.toggle("hidden", visibleCount > 0);
  }
}

if (patientSearch) {
  patientSearch.addEventListener("input", filterPatients);
}

if (clearSearch && patientSearch) {
  clearSearch.addEventListener("click", () => {
    patientSearch.value = "";
    filterPatients();
  });
}

// Форма записи на приём
const appointmentForm = document.querySelector("#appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.querySelector("#patientName").value.trim();
    const policy = document.querySelector("#policyInput").value.trim();
    const dept = document.querySelector("#departmentSelect").value;
    const date = document.querySelector("#visitDate").value;

    if (!name || !policy || !dept || !date) {
      showToast("Пожалуйста, заполните все обязательные поля формы.");
      return;
    }

    showToast(`Запись оформлена: ${name} (${dept}, ${date})`);
    appointmentForm.reset();
  });
}

// Оповещения
const markReadBtn = document.querySelector("#markReadBtn");
if (markReadBtn) {
  markReadBtn.addEventListener("click", () => {
    document.querySelectorAll(".alert-item.unread").forEach(item => {
      item.classList.remove("unread");
    });
    const badge = document.querySelector(".badge");
    if (badge) badge.textContent = "0";
    showToast("Все системные оповещения отмечены как прочитанные.");
  });
}
