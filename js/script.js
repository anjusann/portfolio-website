document.documentElement.classList.add("js");

// Phone menu
const menuButton = document.querySelector(".menu-button");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}
menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuButton.focus(); }
});

// Project filter
const filters = [...document.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll(".project")];
const grid = document.querySelector(".projects");

function applyFilter(name) {
  let count = 0;
  projects.forEach((project) => {
    const show = name === "all" || project.dataset.tags.split(" ").includes(name);
    project.hidden = !show;
    if (show) count += 1;
  });
  grid.classList.toggle("filtered", name !== "all");
  filters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === name)));
  document.getElementById("filter-status").textContent = `${count} projects shown`;
}
filters.forEach((button) => button.addEventListener("click", () => applyFilter(button.dataset.filter)));

// A link to a project must work even if a filter has hidden it
document.querySelectorAll(".shelf a").forEach((link) => link.addEventListener("click", () => applyFilter("all")));

// Highlight the section being read
const links = [...menu.querySelectorAll("a")];
const sections = links.map((link) => document.querySelector(link.getAttribute("href")));

function markSection() {
  let current = -1;
  sections.forEach((section, i) => { if (section.getBoundingClientRect().top < window.innerHeight * 0.35) current = i; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
markSection();
