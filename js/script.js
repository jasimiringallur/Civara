const WHATSAPP_PHONE = "918921849979";
const DEFAULT_WHATSAPP_MESSAGE = "Hello CIVARA, I would like to book a consultation. Could you please share the available appointment times?";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-navigation");
const toast = document.querySelector("#site-toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4500);
}

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function isWhatsAppConfigured() {
  return /^\d{7,15}$/.test(WHATSAPP_PHONE);
}

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!isWhatsAppConfigured()) {
      event.preventDefault();
      showToast("WhatsApp booking will be available once CIVARA's phone number is configured.");
      return;
    }

    const label = link.getAttribute("aria-label") || link.textContent.trim();
    const message = label.toLowerCase().includes("ask about")
      ? `Hello CIVARA, I would like to know more about ${label.replace(/^Ask about /i, "").replace(/ support$/i, "")}.`
      : DEFAULT_WHATSAPP_MESSAGE;
    link.href = whatsappUrl(message);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navigation.classList.remove("is-open");
  });
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.remove("is-error");

  if (!contactForm.reportValidity()) {
    formStatus.textContent = "Please check the highlighted fields and try again.";
    formStatus.classList.add("is-error");
    return;
  }

  if (!isWhatsAppConfigured()) {
    formStatus.textContent = "WhatsApp booking is temporarily unavailable. Please try again later.";
    formStatus.classList.add("is-error");
    return;
  }

  const formData = new FormData(contactForm);
  const message = [
    "Hello CIVARA, I would like to book a consultation. Could you please share the available appointment times?",
    `Name: ${formData.get("fullName")}`,
    `Phone: ${formData.get("phone")}`,
    `Preferred consultation: ${formData.get("consultation")}`,
    formData.get("message") ? `Message: ${formData.get("message")}` : "",
  ].filter(Boolean).join("\n");

  window.location.assign(whatsappUrl(message));
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

const floatingWhatsApp = document.querySelector(".floating-whatsapp");
if ("IntersectionObserver" in window) {
  const visibleSections = new Set();
  const contactVisibilityObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleSections.add(entry.target);
      else visibleSections.delete(entry.target);
    });

    const shouldHide = visibleSections.size > 0;
    floatingWhatsApp.classList.toggle("is-hidden", shouldHide);
    floatingWhatsApp.setAttribute("aria-hidden", String(shouldHide));
    if (shouldHide) floatingWhatsApp.setAttribute("tabindex", "-1");
    else floatingWhatsApp.removeAttribute("tabindex");
  }, { threshold: 0 });

  document.querySelectorAll("#contact, .site-footer").forEach((section) => contactVisibilityObserver.observe(section));
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}
