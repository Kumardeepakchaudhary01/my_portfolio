const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
const backToTop = document.getElementById("backToTop");
const themeToggle = document.getElementById("themeToggle");
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    const tag = button.dataset.filter;

    projects.forEach((project) => {
      const tags = project.dataset.tags || "";
      const show = tag === "all" || tags.includes(tag);
      project.style.display = show ? "flex" : "none";
    });
  });
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

navToggle.addEventListener("click", () => {
  siteNav.classList.toggle("open");
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => siteNav.classList.remove("open"));
});

const revealElements = document.querySelectorAll(".section, .hero-card, .hero-content, .card");
revealElements.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((el) => observer.observe(el));

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme === "dark") {
  document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

if (window.emailjs) {
  emailjs.init("MWZTD6rEKs8HqiK2E");
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!window.emailjs) {
      if (formStatus) formStatus.textContent = "EmailJS not loaded";
      return;
    }

    if (formStatus) formStatus.textContent = "Sending...";
    const serviceId = "service_yq6yint";
    const templateId = "template_ufqlc6c";

    emailjs.sendForm(serviceId, templateId, contactForm).then(
      () => {
        if (formStatus) formStatus.textContent = "Message sent!";
        contactForm.reset();
      },
      () => {
        if (formStatus) formStatus.textContent = "Failed to send. Try again.";
      }
    );
  });
}
