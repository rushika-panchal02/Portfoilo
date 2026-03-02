window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".transparent-nav");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

const canvas = document.getElementById("starTrail");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let trail = [];

document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

let isHoveringInteractive = false;

function isInteractive(element) {
  return element.closest("a, button, input, textarea, select, .nav-link");
}

document.addEventListener("mouseover", (e) => {
  if (isInteractive(e.target)) {
    canvas.classList.add("hide");
    document.body.style.cursor = "auto";
    isHoveringInteractive = true;
  }
});

document.addEventListener("mouseout", (e) => {
  if (isInteractive(e.target)) {
    canvas.classList.remove("hide");
    document.body.style.cursor = "none";
    isHoveringInteractive = false;
  }
});

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (isHoveringInteractive) {
    requestAnimationFrame(draw);
    return;
  }

  trail.push({ x: mouse.x, y: mouse.y });
  if (trail.length > 40) trail.shift(); // longer tail

  for (let i = 0; i < trail.length - 1; i++) {
    const p1 = trail[i];
    const p2 = trail[i + 1];

    const t = i / trail.length;

    const hue = 285 - t * 90;

    const lightness = 60 + t * 12;

    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);

    ctx.lineWidth = 5.5 * t + 0.35;
    ctx.strokeStyle = `hsla(${hue}, 98%, ${lightness}%, ${0.4 + t * 0.6})`;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.shadowColor = `hsla(${hue}, 100%, 72%, 1)`;
    ctx.shadowBlur = 24 * t;

    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(mouse.x, mouse.y, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";

  ctx.shadowColor = "rgba(199,191,255,1)";
  ctx.shadowBlur = 25;

  ctx.fill();

  requestAnimationFrame(draw);
}

draw();

if ("ontouchstart" in window) {
  canvas.style.display = "none";
}

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${index * 0.15}s`;
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 },
);

reveals.forEach((el) => observer.observe(el));

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.remove("active");

          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  },
  {
    threshold: 0.6,
  },
);

sections.forEach((section) => {
  navObserver.observe(section);
});

const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        formMessage.textContent = "Message sent successfully ✨";
        formMessage.style.color = "#7f5af0";
        formMessage.classList.add("show");

        form.reset();

        setTimeout(() => {
          formMessage.classList.remove("show");
        }, 4000);
      } else {
        formMessage.textContent = "Oops! Something went wrong.";
        formMessage.style.color = "red";
        formMessage.classList.add("show");

        setTimeout(() => {
          formMessage.classList.remove("show");
        }, 4000);
      }
    } catch (error) {
      formMessage.textContent = "Network error. Try again.";
      formMessage.style.color = "red";
      formMessage.classList.add("show");

      setTimeout(() => {
        formMessage.classList.remove("show");
      }, 4000);
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const projects = document.querySelectorAll(".project-card");
  const loadBtn = document.getElementById("loadMoreBtn");

  const projectsPerClick = 3;
  let visibleCount = 3;

  projects.forEach((project, index) => {
    if (index >= visibleCount) {
      project.style.display = "none";
    }
  });

  loadBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (visibleCount >= projects.length) return;

    loadBtn.textContent = "Loading...";
    loadBtn.style.pointerEvents = "none";
    loadBtn.style.opacity = "0.7";

    setTimeout(function () {
      let nextCount = visibleCount + projectsPerClick;

      projects.forEach((project, index) => {
        if (index < nextCount) {
          project.style.display = "block";
        }
      });

      visibleCount = nextCount;

      loadBtn.style.pointerEvents = "auto";
      loadBtn.style.opacity = "1";
      loadBtn.textContent = "More";

      if (visibleCount >= projects.length) {
        loadBtn.textContent = "No More Projects";
        loadBtn.style.pointerEvents = "none";
        loadBtn.style.opacity = "0.6";
      }
    }, 800);
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (
        window.innerWidth < 992 &&
        navbarCollapse.classList.contains("show")
      ) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
          toggle: false,
        });
        bsCollapse.hide();
      }
    });
  });
});
