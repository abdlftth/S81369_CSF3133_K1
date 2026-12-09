/* ====== AUTOMATIC SLIDESHOW LOGIC ===== */
let slideIndex = 0;
let slideTimer = null;

function showSlides(manualIndex = null) {
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");

  if (slides.length === 0) return;

  if (manualIndex !== null) {
    slideIndex = manualIndex;
  } else {
    slideIndex++;
  }

  if (slideIndex > slides.length) slideIndex = 1;
  if (slideIndex < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";
  if (dots[slideIndex - 1]) {
    dots[slideIndex - 1].classList.add("active");
  }

  clearTimeout(slideTimer);
  slideTimer = setTimeout(() => showSlides(), 3500);
}

function currentSlide(n) {
  showSlides(n);
}

/* ==== COLLAPSIBLE SECTION (ACCORDION) LOGIC ====== */
function initCollapsibles() {
  const buttons = document.querySelectorAll(".collapsible-btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      const icon = btn.querySelector(".icon");
      const content = btn.nextElementSibling;

      if (content.style.maxHeight) {
        content.style.maxHeight = null;
        icon.textContent = "+";
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.textContent = "−";
      }
    });
  });
}

/* ====== PROGRESS BAR ANIMATION & SCROLL TRACKER ======= */
function animateSkillBars() {
  const bars = document.querySelectorAll(".progress-fill");
  bars.forEach((bar) => {
    bar.style.width = "0%";
    const target = bar.getAttribute("data-progress");
    setTimeout(() => {
      bar.style.width = target + "%";
    }, 100);
  });
}

function updateScrollProgressAndNav() {

  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    progressBar.style.width = scrolled + "%";
  }

  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-item");

  let currentId = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 160;
    if (scrollTop >= sectionTop) {
      currentId = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
}

/* ===== FORM ON IMAGE INTERACTIVITY ====== */
function initLoginForm() {
  const form = document.getElementById("clientLoginForm");
  const feedback = document.getElementById("formFeedback");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim();
    feedback.textContent = `Welcome back, ${email}! Redirecting to your workspace...`;
    form.reset();
  });
}

/* ====== INITIALIZE ALL COMPONENTS ON PAGE LOAD ======== */
document.addEventListener("DOMContentLoaded", () => {
  showSlides();
  initCollapsibles();
  animateSkillBars();
  initLoginForm();

  const replayBtn = document.getElementById("replayProgressBtn");
  if (replayBtn) {
    replayBtn.addEventListener("click", animateSkillBars);
  }

  window.addEventListener("scroll", updateScrollProgressAndNav);
});