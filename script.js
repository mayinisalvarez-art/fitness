document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initRoutineTabs();
  initProteinCalculator();
  initAccordion();
  initWeeklyPlanner();

  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initRoutineTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  if (!buttons.length || !panels.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = `panel-${btn.dataset.tab}`;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      panels.forEach((panel) => {
        const isTarget = panel.id === targetId;
        panel.classList.toggle("active", isTarget);
        panel.hidden = !isTarget;
      });
    });
  });
}

function initProteinCalculator() {
  const form = document.getElementById("protein-form");
  const weightInput = document.getElementById("weight-input");
  const activitySelect = document.getElementById("activity-select");
  const gramsEl = document.getElementById("protein-grams");
  const breakdownEl = document.getElementById("protein-breakdown");

  if (!form || !weightInput || !activitySelect || !gramsEl || !breakdownEl) return;

  const calculate = () => {
    const rawWeight = parseFloat(weightInput.value);
    const factor = parseFloat(activitySelect.value);

    if (Number.isNaN(rawWeight) || rawWeight < 35 || rawWeight > 180) {
      gramsEl.textContent = "—";
      breakdownEl.innerHTML =
        "Por favor, introduce un peso válido entre <strong>35 y 180 kg</strong>.";
      return;
    }

    const totalGrams = Math.round(rawWeight * factor);
    const perThreeMeals = Math.round(totalGrams / 3);
    const perFourMeals = Math.round(totalGrams / 4);

    gramsEl.textContent = `${totalGrams} g`;
    breakdownEl.innerHTML = `Aproximadamente <strong>${perThreeMeals} g por comida</strong> en 3 comidas principales (o ${perFourMeals} g en 4 tomas).`;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });

  weightInput.addEventListener("input", calculate);
  activitySelect.addEventListener("change", calculate);
  calculate();
}

function initAccordion() {
  const triggers = document.querySelectorAll(".accordion-trigger");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      trigger.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });
}

function initWeeklyPlanner() {
  const STORAGE_KEY = "plenitud55_habitos_semanales";
  const checkboxes = document.querySelectorAll('#habit-list input[type="checkbox"]');
  const countEl = document.getElementById("progress-count");
  const fillEl = document.getElementById("progress-fill");
  const progressBarRole = document.getElementById("progress-bar-role");
  const messageEl = document.getElementById("planner-message");
  const resetBtn = document.getElementById("reset-habits");

  if (!checkboxes.length) return;

  let savedState = {};
  try {
    savedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    savedState = {};
  }

  const updateUI = () => {
    const total = checkboxes.length;
    let completed = 0;

    checkboxes.forEach((cb) => {
      if (cb.checked) completed += 1;
    });

    const percent = Math.round((completed / total) * 100);
    if (countEl) countEl.textContent = `${completed} de ${total}`;
    if (fillEl) fillEl.style.width = `${percent}%`;
    if (progressBarRole) progressBarRole.setAttribute("aria-valuenow", String(completed));

    if (messageEl) {
      if (completed === 0) {
        messageEl.textContent = "Cada pequeño paso cuenta. ¡Tú puedes!";
      } else if (completed < total) {
        messageEl.textContent = `¡Vas muy bien! Llevas un ${percent}% de tu semana.`;
      } else {
        messageEl.textContent = "¡Semana completa! Tu fuerza y constancia marcan la diferencia.";
      }
    }
  };

  checkboxes.forEach((cb) => {
    const key = cb.dataset.habit;
    if (key && savedState[key]) {
      cb.checked = true;
    }

    cb.addEventListener("change", () => {
      if (key) {
        savedState[key] = cb.checked;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
        } catch {
          // Ignorar errores de almacenamiento si el navegador lo bloquea
        }
      }
      updateUI();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
      savedState = {};
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignorar errores de almacenamiento
      }
      updateUI();
    });
  }

  updateUI();
}
