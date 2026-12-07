"use strict";

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("main section[id]")];
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = themeToggle.querySelector("span");

document.querySelector("#year").textContent = new Date().getFullYear();

function setMenu(open) {
  navToggle.classList.toggle("open", open);
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

navToggle.addEventListener("click", () => {
  setMenu(!navMenu.classList.contains("open"));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav") && navMenu.classList.contains("open")) {
    setMenu(false);
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);

  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) {
      current = section.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}, { passive: true });

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  document.body.classList.add("light");
  themeToggle.setAttribute("aria-label", "Switch to dark theme");
  themeIcon.textContent = "☾";
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeIcon.textContent = isLight ? "☾" : "☼";
});

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("visible");
});

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

function validateField(field) {
  const error = document.querySelector(`#${field.id}-error`);
  let message = "";

  if (field.value.trim() === "") {
    message = "This field is required.";
  } else if (field.id === "email" && !field.validity.valid) {
    message = "Enter a valid email address.";
  } else if (field.id === "name" && field.value.trim().length < 2) {
    message = "Enter at least 2 characters.";
  } else if (field.id === "subject" && field.value.trim().length < 3) {
    message = "Enter at least 3 characters.";
  } else if (field.id === "message" && field.value.trim().length < 10) {
    message = "Enter at least 10 characters.";
  }

  field.classList.toggle("invalid", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));

  if (error) error.textContent = message;

  return !message;
}

// Validate fields when visitors leave or edit them
form.querySelectorAll("input:not([type='hidden']), textarea").forEach((field) => {
  field.addEventListener("blur", () => validateField(field));

  field.addEventListener("input", () => {
    if (field.classList.contains("invalid")) {
      validateField(field);
    }
  });
});

// Submit contact form to Formspree
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fields = [...form.querySelectorAll("input:not([type='hidden']), textarea")];

  const valid = fields.map(validateField).every(Boolean);

  if (!valid) {
    status.textContent = "Please correct the highlighted fields.";
    fields.find((field) => field.classList.contains("invalid"))?.focus();
    return;
  }

  const submitButton = form.querySelector(".form-submit");
  const originalButtonText = submitButton.innerHTML;

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  status.textContent = "";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json"
      }
    });

    const result = await response.json();

    if (response.ok) {
      status.textContent = "Thank you! Your message has been sent successfully. I'll get back to you soon.";

      status.classList.remove("error");
      status.classList.add("success");

      form.reset();

      fields.forEach((field) => {
        field.classList.remove("invalid");
        field.setAttribute("aria-invalid", "false");

        const error = document.querySelector(`#${field.id}-error`);
        if (error) error.textContent = "";
      });

    } else {
      status.textContent =
        result.errors?.map((error) => error.message).join(", ") ||
        "Sorry, your message could not be sent. Please try again.";

      status.classList.remove("success");
      status.classList.add("error");
    }

  } catch (error) {
    status.textContent = "A network error occurred. Please check your internet connection and try again.";

    status.classList.remove("success");
    status.classList.add("error");

  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
  }
});