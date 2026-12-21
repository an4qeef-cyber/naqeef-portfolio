// Responsive mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const opened = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Dark / light theme switch (preference is saved in this browser)
const themeButton = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("naqeef-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
function updateThemeButton() {
  const light = document.body.classList.contains("light-theme");
  themeButton.textContent = light ? "☾" : "☼";
  themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("naqeef-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  updateThemeButton();
});

// Reveal content on scroll
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add("visible"));

// Reading progress bar
const progress = document.querySelector(".scroll-progress");
function updateProgress() {
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${total > 0 ? (window.scrollY / total) * 100 : 0}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

// Project category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.toggle("active", item === button));
  const filter = button.dataset.filter;
  projectCards.forEach(card => {
    const show = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("is-hidden", !show);
  });
}));

// Project detail modal
const projectInfo = {
  honeypot: {
    title: "Honeypot with Attack Log Analysis",
    description: "This project uses Cowrie in a controlled lab environment to emulate SSH/Telnet services and record interaction attempts. The captured logs can be processed with Python to summarise source IP addresses, usernames, attempted commands and activity patterns. The aim is to make attack activity easier to review through clear statistics and visualisations.",
    tools: ["Cowrie", "Ubuntu", "Python", "Streamlit", "VirtualBox"]
  },
  registration: {
    title: "Student Registration System",
    description: "A web-based student registration project designed to organise student information and course-related records. Features include a dashboard, registration form, student list management and timetable viewing.",
    tools: ["HTML", "CSS", "JavaScript", "Local Storage"]
  },
  pentest: {
    title: "Penetration Testing Mini Project",
    description: "A practical security exercise conducted in a controlled CTF environment. The work involved using Kali Linux tools to assess a target application, identify SQL injection and web server misconfiguration issues, and document findings.",
    tools: ["Kali Linux", "SQL", "Web Security", "CTF"]
  },
  samba: {
    title: "Samba Server Project",
    description: "A system administration project configuring a Samba file server to share folders between Linux and Windows machines. The work covered shared directory configuration, user access and permissions, and connectivity troubleshooting.",
    tools: ["Linux", "Samba", "Windows", "File Sharing"]
  }
};
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalTech = document.getElementById("modal-tech");
let lastFocused = null;
document.querySelectorAll(".details-btn").forEach(button => button.addEventListener("click", () => {
  const data = projectInfo[button.dataset.project];
  if (!data) return;
  lastFocused = button;
  modalTitle.textContent = data.title;
  modalDescription.textContent = data.description;
  modalTech.replaceChildren(...data.tools.map(tool => {
    const tag = document.createElement("span"); tag.textContent = tool; return tag;
  }));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}));
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}
modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Copy email address
const copyButton = document.getElementById("copy-email");
const email = "naqeef.ahmadfauzamshah@student.gmi.edu.my";
const feedback = document.getElementById("copy-feedback");
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = "Email address copied to clipboard.";
  } catch {
    feedback.textContent = `Please copy: ${email}`;
  }
});

// Back to top and dynamic year
document.getElementById("back-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("current-year").textContent = new Date().getFullYear();
