// Current Page

const navbarLinks = document.querySelectorAll(".buttons a");
const sections = document.querySelectorAll("#home, .p3r-divider");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      current = section.getAttribute("id");
    }
  });
  // For contact me last page
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 50
  ) {
    current = "contact";
  }
  navbarLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Smooth scroll reveal
const revealElements = document.querySelectorAll(
  ".home-text, .home-image, .subhead, .aboutme-info, .add-content, .skill1, .skill2, .skill3, .skill4, .project1, .project2, .project3, .contacts-email, .contacts-number, .contacts-github",
);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible");
      }
    });
  },
  { threshold: 0.15 },
);
revealElements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});
