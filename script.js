document.addEventListener("DOMContentLoaded", () => {
  // ===== 1. Footer Year =====
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ===== 2. Theme Toggle (Saved in localStorage) =====
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("rk-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("rk-theme", next);
    });
  }

  // ===== 3. Mobile Hamburger Menu =====
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ===== 4. Project Category Filter =====
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden-card", !matches);
      });
    });
  });

  // ===== 5. Scroll Reveal Animation =====
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // ===== 6. Static Contact Form (Web3Forms) =====
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (contactForm && formStatus && submitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      formStatus.className = "form-status";
      formStatus.textContent = "";

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const projectType = String(formData.get("project_type") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const accessKey = String(formData.get("access_key") || "").trim();

      if (!name || !email || !projectType || !message) {
        formStatus.textContent = "Please fill out all required fields.";
        formStatus.classList.add("error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("error");
        return;
      }

      if (accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
        formStatus.textContent = "Add your free Web3Forms access key in index.html to enable form submissions.";
        formStatus.classList.add("error");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
        });
        const data = await res.json();

        if (data.success) {
          formStatus.textContent = "Thanks! Your message has been sent. I'll get back to you soon.";
          formStatus.classList.add("success");
          contactForm.reset();
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch (err) {
        formStatus.textContent = "Something went wrong. Please email me directly or use WhatsApp.";
        formStatus.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    });
  }
});