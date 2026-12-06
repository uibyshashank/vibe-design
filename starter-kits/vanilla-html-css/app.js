// 1. ELEMENTS
const form = document.getElementById("demo-form");
const projectInput = document.getElementById("project-name");
const projectError = document.getElementById("project-name-error");
const stateOutput = document.getElementById("state-output");
const modalBackdrop = document.getElementById("modal-backdrop");
const openModalBtn = document.getElementById("open-modal-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const confirmModalBtn = document.getElementById("confirm-modal-btn");
const toast = document.getElementById("toast");

let toastTimer = null;

// 2. TOAST HELPER
function showToast(message) {
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

// 3. FORM VALIDATION
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = projectInput.value.trim();

  if (!value) {
    projectError.textContent = "Please enter a project name before saving.";
    projectError.hidden = false;
    projectInput.setAttribute("aria-invalid", "true");
    projectInput.setAttribute("aria-describedby", "project-name-error");
    projectInput.focus();
    return;
  }

  projectError.hidden = true;
  projectInput.removeAttribute("aria-invalid");
  projectInput.removeAttribute("aria-describedby");
  showToast(`Saved "${value}"`);
});

// 4. UI STATE EXPLORER (Loading / Empty / Error / Success)
const stateMessages = {
  loading: { className: "status-box", text: "Loading projects... Please wait." },
  empty: { className: "status-box", text: "No projects yet. Create your first project using the form." },
  error: { className: "status-box error", text: "Could not load projects. Check your connection and try again." },
  success: { className: "status-box success", text: "All projects synced and ready for Browser QA." },
};

document.querySelectorAll("[data-state]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-state");
    const state = stateMessages[key];
    if (!state) return;
    stateOutput.className = state.className;
    stateOutput.textContent = state.text;
  });
});

// 5. ACCESSIBLE MODAL (Open, Close, Escape key, Focus Trap & Focus Return)
const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let lastFocusedBeforeModal = null;

function openModal() {
  lastFocusedBeforeModal = document.activeElement;
  modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  const focusables = modalBackdrop.querySelectorAll(FOCUSABLE_SELECTOR);
  if (focusables.length > 0) {
    focusables[0].focus();
  }
}

function closeModal() {
  modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus();
  } else {
    openModalBtn.focus();
  }
}

openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
confirmModalBtn.addEventListener("click", () => {
  closeModal();
  showToast("Action confirmed");
});

modalBackdrop.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (modalBackdrop.hidden) return;
  if (event.key === "Escape") {
    closeModal();
    return;
  }
  if (event.key === "Tab") {
    const focusables = Array.from(modalBackdrop.querySelectorAll(FOCUSABLE_SELECTOR));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
