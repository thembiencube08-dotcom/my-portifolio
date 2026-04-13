const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navLinkItems = document.querySelectorAll(".nav-links a");
const revealItems = document.querySelectorAll(".reveal");
const typingText = document.querySelector("#typing-text");
const contactForm = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");
const yearNode = document.querySelector("#year");

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const onScroll = () => {
  if (!header) {
    return;
  }
  header.classList.toggle("scrolled", window.scrollY > 10);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinkItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const observer = new IntersectionObserver(
  (entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        instance.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18, rootMargin: "0px 0px -30px 0px" }
);

revealItems.forEach((item) => observer.observe(item));

const typingWords = ["a Developer", "a Student Coder", "a Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const runTyping = () => {
  if (!typingText) {
    return;
  }

  const currentWord = typingWords[wordIndex];
  typingText.textContent = currentWord.slice(0, charIndex);

  if (!deleting && charIndex < currentWord.length) {
    charIndex += 1;
    setTimeout(runTyping, 95);
    return;
  }

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    setTimeout(runTyping, 1150);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(runTyping, 60);
    return;
  }

  deleting = false;
  wordIndex = (wordIndex + 1) % typingWords.length;
  setTimeout(runTyping, 260);
};

runTyping();

const projectDetailBtns = document.querySelectorAll(".project-detail-btn");
const detailOverlay = document.getElementById("project-detail-overlay");
const detailImage = document.getElementById("detail-image");
const detailTitle = document.getElementById("detail-title");
const detailDescription = document.getElementById("detail-description");
const detailDetails = document.getElementById("detail-details");
const detailLink = document.getElementById("detail-link");
const footer = document.querySelector(".site-footer");
const closeDetail = document.querySelector(".close-detail");

const closeProjectDetail = () => {
  if (!detailOverlay) return;
  detailOverlay.classList.remove("active");
  detailOverlay.setAttribute("aria-hidden", "true");
  footer?.classList.remove("hide-footer-links");
  document.body.classList.remove("no-scroll");
};

const openProjectDetail = (button) => {
  if (!detailOverlay || !button) return;

  const title = button.dataset.title || "Project Details";
  const description = button.dataset.description || "More information about this project.";
  const details = button.dataset.details || "Responsive design and interaction details are shown here.";
  const image = button.dataset.image || "";
  const link = button.dataset.link || "#";
  const linktext = button.dataset.linktext || "View Project";

  detailTitle.textContent = title;
  detailDescription.textContent = description;
  detailDetails.textContent = details;
  detailImage.src = image;
  detailImage.alt = title;
  detailLink.href = link;
  detailLink.textContent = linktext;

  detailOverlay.classList.add("active");
  detailOverlay.setAttribute("aria-hidden", "false");
  footer?.classList.add("hide-footer-links");
  document.body.classList.add("no-scroll");
};

projectDetailBtns.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openProjectDetail(event.currentTarget);
  });
});

closeDetail?.addEventListener("click", closeProjectDetail);
detailOverlay?.addEventListener("click", (event) => {
  if (event.target === detailOverlay) {
    closeProjectDetail();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && detailOverlay?.classList.contains("active")) {
    closeProjectDetail();
  }
});

if (contactForm && formNote) {
  // Form submission handled by formsubmit.co
}
