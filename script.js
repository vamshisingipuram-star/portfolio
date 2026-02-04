const navLinks = document.querySelectorAll(".nav-link");
const sections = [...document.querySelectorAll("main section")];
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");
const recruiterToggle = document.querySelector(".recruiter-toggle");
const floatingContact = document.querySelector(".floating-contact");
const body = document.body;

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const highlightActive = () => {
  let current = sections[0];
  const scrollPos = window.scrollY + 120;

  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) {
      current = section;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
};

window.addEventListener("scroll", highlightActive);
window.addEventListener("load", highlightActive);

const applyTheme = (theme) => {
  body.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  document.querySelectorAll("[data-theme-value]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.themeValue === theme);
  });
};

const applyAccent = (accent) => {
  body.dataset.accent = accent;
  localStorage.setItem("accent", accent);
  document.querySelectorAll("[data-accent-value]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.accentValue === accent);
  });
};

const storedTheme = localStorage.getItem("theme");
const storedAccent = localStorage.getItem("accent");
if (storedTheme) applyTheme(storedTheme);
if (storedAccent) applyAccent(storedAccent);

document.querySelectorAll("[data-theme-value]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themeValue));
});

document.querySelectorAll("[data-accent-value]").forEach((btn) => {
  btn.addEventListener("click", () => applyAccent(btn.dataset.accentValue));
});

document.querySelectorAll("[data-contrast]").forEach((btn) => {
  btn.addEventListener("click", () => {
    body.classList.toggle("high-contrast");
  });
});

if (recruiterToggle) {
  recruiterToggle.addEventListener("click", () => {
    body.classList.toggle("recruiter-mode");
    recruiterToggle.textContent = body.classList.contains("recruiter-mode") ? "Exit Recruiter" : "Recruiter View";
  });
}

const skillFilters = document.querySelectorAll("[data-skill-filter]");
const skillCards = document.querySelectorAll(".skill-card");

skillFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const value = filter.dataset.skillFilter;
    skillFilters.forEach((btn) => btn.classList.remove("is-active"));
    filter.classList.add("is-active");
    skillCards.forEach((card) => {
      const match = value === "all" || card.dataset.skill === value;
      card.style.display = match ? "block" : "none";
    });
  });
});

const counters = document.querySelectorAll(".counter");
const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;
  const increment = Math.max(1, Math.floor(target / 60));
  const tick = () => {
    current += increment;
    if (current >= target) {
      counter.textContent = target;
    } else {
      counter.textContent = current;
      requestAnimationFrame(tick);
    }
  };
  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const meterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const level = fill.dataset.level;
        fill.style.width = `${level}%`;
        meterObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.8 }
);

document.querySelectorAll(".meter-fill").forEach((fill) => meterObserver.observe(fill));

const modalButtons = document.querySelectorAll("[data-open-modal]");
const modalCloseButtons = document.querySelectorAll("[data-close-modal]");

modalButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.openModal;
    const modal = document.querySelector(`#modal-${id}`);
    if (modal) modal.showModal();
  });
});

modalCloseButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = btn.closest("dialog");
    if (modal) modal.close();
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

const emailButtons = document.querySelectorAll("[data-copy-email]");
emailButtons.forEach((emailButton) => {
  emailButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailButton.dataset.copyEmail);
      const original = emailButton.textContent;
      emailButton.textContent = "Copied!";
      setTimeout(() => {
        emailButton.textContent = original;
      }, 1500);
    } catch (error) {
      emailButton.textContent = "Copy failed";
    }
  });
});

if (floatingContact) {
  const floatingMain = floatingContact.querySelector(".floating-main");
  if (floatingMain) {
    floatingMain.addEventListener("click", () => {
      document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
    });
  }
}

const shareButton = document.querySelector(".share-btn");
if (shareButton) {
  shareButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      shareButton.textContent = "Link Copied!";
      setTimeout(() => {
        shareButton.textContent = "Share Portfolio";
      }, 1500);
    } catch (error) {
      shareButton.textContent = "Copy failed";
    }
  });
}

const lastUpdated = document.querySelector("#last-updated");
if (lastUpdated) {
  const modified = new Date(document.lastModified);
  lastUpdated.textContent = modified.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
