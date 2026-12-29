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

  // ===== 4. Clickable Featured Project Cards (index.html) =====
  const linkedCards = document.querySelectorAll(".project-card[data-href]");
  linkedCards.forEach((card) => {
    const navigate = () => {
      const target = card.dataset.href;
      if (target) window.location.href = target;
    };

    card.addEventListener("click", (e) => {
      // Allow external links (e.g., Live Demo) inside the card to work normally
      if (e.target.closest("a, button")) return;
      navigate();
    });

    card.addEventListener("keydown", (e) => {
      if (e.target !== card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigate();
      }
    });
  });

  // ===== 5. Project Category Filter (index.html) =====
  const allProjectsGrid = document.getElementById("allProjectsGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (!allProjectsGrid) {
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
  }

  // ===== 6. All Projects Showcase Page (projects.html) =====
  if (allProjectsGrid && typeof PROJECTS_DATA !== "undefined" && Array.isArray(PROJECTS_DATA)) {
    const projectCount = document.getElementById("projectCount");
    const showcaseEmpty = document.getElementById("showcaseEmpty");
    const spotlightSection = document.getElementById("spotlightSection");
    const spotlightNotFound = document.getElementById("spotlightNotFound");
    const dismissNotFound = document.getElementById("dismissNotFound");
    const moreProjectsHeader = document.getElementById("moreProjectsHeader");
    const projectSearch = document.getElementById("projectSearch");
    const lightbox = document.getElementById("lightbox");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxDesc = document.getElementById("lightboxDesc");
    const lightboxLink = document.getElementById("lightboxLink");
    const lightboxClose = document.getElementById("lightboxClose");

    const validCategories = ["all", "web", "wordpress", "design"];
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = (params.get("category") || "all").toLowerCase();
    let activeProjectId = (params.get("project") || "").trim();
    let activeFilter = validCategories.includes(requestedCategory) ? requestedCategory : "all";
    let searchTerm = "";

    const getProjectUrl = (id) => {
      const url = new URL(window.location.href);
      url.search = "";
      url.searchParams.set("project", id);
      return url.toString();
    };

    const getRelativeProjectLink = (id) => `./projects.html?project=${encodeURIComponent(id)}`;

    const copyText = async (text) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch (err) {
          // Fall through to legacy copy
        }
      }
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(textarea);
      return ok;
    };

    const createCopyButton = (projectId, labelText = "Copy Link", extraClass = "copy-link-btn") => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = extraClass;
      btn.setAttribute("aria-label", `Copy direct link for ${projectId}`);
      const iconSvg =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>' +
        '<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>' +
        "</svg>";
      btn.innerHTML = `${iconSvg}<span>${labelText}</span>`;

      let timer;
      btn.addEventListener("click", async () => {
        const ok = await copyText(getProjectUrl(projectId));
        const span = btn.querySelector("span");
        if (span) span.textContent = ok ? "Copied!" : "Copy failed";
        btn.classList.toggle("copied", ok);
        clearTimeout(timer);
        timer = setTimeout(() => {
          if (span) span.textContent = labelText;
          btn.classList.remove("copied");
        }, 1800);
      });
      return btn;
    };

    const createFallbackEl = (project) => {
      const fallback = document.createElement("div");
      const thumbClass = project.thumbStyle || "thumb-indigo";
      fallback.className = `showcase-fallback ${thumbClass}`;
      fallback.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      `;
      const label = document.createElement("span");
      label.textContent = project.categoryLabel || "Project Preview";
      const hint = document.createElement("small");
      hint.textContent = "Screenshot coming soon";
      fallback.appendChild(label);
      fallback.appendChild(hint);
      return fallback;
    };

    const createMediaContent = (project, containerEl) => {
      const imageSrc = (project.image || "").trim();
      if (imageSrc) {
        const imgBtn = document.createElement("button");
        imgBtn.type = "button";
        imgBtn.className = "showcase-img-btn";
        imgBtn.setAttribute("aria-label", `Preview screenshot of ${project.title}`);

        const img = document.createElement("img");
        img.className = "showcase-img";
        img.src = imageSrc;
        img.alt = `${project.title} screenshot`;
        img.loading = "lazy";

        img.addEventListener("error", () => {
          containerEl.innerHTML = "";
          containerEl.appendChild(createFallbackEl(project));
        });

        const hint = document.createElement("span");
        hint.className = "showcase-zoom-hint";
        hint.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="11" cy="11" r="8"></circle>' +
          '<line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
          '<line x1="11" y1="8" x2="11" y2="14"></line>' +
          '<line x1="8" y1="11" x2="14" y2="11"></line>' +
          "</svg> Preview";

        imgBtn.appendChild(img);
        imgBtn.appendChild(hint);
        imgBtn.addEventListener("click", () => openLightbox(project));
        containerEl.appendChild(imgBtn);
      } else {
        containerEl.appendChild(createFallbackEl(project));
      }
    };

    const openLightbox = (project) => {
      if (!lightbox || !lightboxImage) return;
      lightboxTitle.textContent = project.title;
      lightboxImage.src = project.image;
      lightboxImage.alt = `${project.title} screenshot`;
      lightboxDesc.textContent = project.description || "";
      if (project.liveUrl) {
        lightboxLink.href = project.liveUrl;
        lightboxLink.hidden = false;
      } else {
        lightboxLink.hidden = true;
      }
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      lightboxImage.src = "";
      document.body.style.overflow = "";
    };

    if (lightbox) {
      lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
        el.addEventListener("click", closeLightbox);
      });
      if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
      });
    }

    const createExternalIcon = () => {
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "ext-icon");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML =
        '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>' +
        '<polyline points="15 3 21 3 21 9"></polyline>' +
        '<line x1="10" y1="14" x2="21" y2="3"></line>';
      return svg;
    };

    const renderSpotlight = () => {
      if (!spotlightSection) return null;
      spotlightSection.innerHTML = "";
      if (spotlightNotFound) spotlightNotFound.hidden = true;

      if (!activeProjectId) {
        spotlightSection.hidden = true;
        if (moreProjectsHeader) moreProjectsHeader.hidden = true;
        return null;
      }

      const project = PROJECTS_DATA.find((p) => p.id === activeProjectId);
      if (!project) {
        spotlightSection.hidden = true;
        if (moreProjectsHeader) moreProjectsHeader.hidden = true;
        if (spotlightNotFound) spotlightNotFound.hidden = false;
        return null;
      }

      const topbar = document.createElement("div");
      topbar.className = "spotlight-topbar";

      const label = document.createElement("span");
      label.className = "spotlight-label";
      label.textContent = "Selected Project";

      const showAllBtn = document.createElement("a");
      showAllBtn.href = "./projects.html";
      showAllBtn.className = "back-link-inline";
      showAllBtn.textContent = "← Show All Projects";

      topbar.appendChild(label);
      topbar.appendChild(showAllBtn);

      const card = document.createElement("article");
      card.className = "card spotlight-card";

      const media = document.createElement("div");
      media.className = "spotlight-media";
      createMediaContent(project, media);

      const body = document.createElement("div");
      body.className = "spotlight-body";

      const meta = document.createElement("div");
      meta.className = "showcase-meta";

      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = project.categoryLabel || project.category || "Project";
      meta.appendChild(badge);

      if (project.date) {
        const dateEl = document.createElement("span");
        dateEl.className = "showcase-date";
        dateEl.textContent = project.date;
        meta.appendChild(dateEl);
      }

      const title = document.createElement("h2");
      title.textContent = project.title;

      const desc = document.createElement("p");
      desc.textContent = project.description || "";

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(desc);

      if (Array.isArray(project.tags) && project.tags.length > 0) {
        const tagRow = document.createElement("div");
        tagRow.className = "tag-row";
        project.tags.forEach((tagText) => {
          const span = document.createElement("span");
          span.textContent = tagText;
          tagRow.appendChild(span);
        });
        body.appendChild(tagRow);
      }

      const actions = document.createElement("div");
      actions.className = "spotlight-actions";

      if (project.liveUrl) {
        const link = document.createElement("a");
        link.href = project.liveUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "btn btn-primary btn-sm";
        link.textContent = `${project.liveLabel || "Visit Live Site"} `;
        link.appendChild(createExternalIcon());
        actions.appendChild(link);
      }

      if (project.id) {
        actions.appendChild(createCopyButton(project.id, "Copy Project Link", "btn btn-secondary btn-sm copy-link-btn"));
      }

      body.appendChild(actions);

      if (project.id) {
        const urlBox = document.createElement("div");
        urlBox.className = "spotlight-url-box";
        const code = document.createElement("code");
        code.textContent = `projects.html?project=${project.id}`;
        const smallLabel = document.createElement("span");
        smallLabel.textContent = "Direct link";
        urlBox.appendChild(smallLabel);
        urlBox.appendChild(code);
        body.appendChild(urlBox);
      }

      card.appendChild(media);
      card.appendChild(body);
      spotlightSection.appendChild(topbar);
      spotlightSection.appendChild(card);
      spotlightSection.hidden = false;
      if (moreProjectsHeader) moreProjectsHeader.hidden = false;

      document.title = `${project.title} — Rahul Kumar`;
      return project;
    };

    const renderProjects = (filter) => {
      const spotlightProject = renderSpotlight();
      const query = searchTerm.trim().toLowerCase();

      const filtered = PROJECTS_DATA.filter((p) => {
        if (spotlightProject && p.id === spotlightProject.id) return false;
        const matchesCat = filter === "all" || (p.category || "").toLowerCase() === filter;
        if (!matchesCat) return false;
        if (!query) return true;
        const haystack = [
          p.title || "",
          p.description || "",
          p.categoryLabel || "",
          ...(Array.isArray(p.tags) ? p.tags : []),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      });

      filterBtns.forEach((b) => {
        const isActive = b.dataset.filter === filter;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      allProjectsGrid.innerHTML = "";

      if (projectCount) {
        const total = filtered.length;
        projectCount.textContent = `Showing ${total} ${total === 1 ? "project" : "projects"}`;
      }

      if (showcaseEmpty) {
        showcaseEmpty.hidden = filtered.length > 0;
      }

      filtered.forEach((project) => {
        const card = document.createElement("article");
        card.className = "card showcase-card";
        card.dataset.category = project.category || "web";

        const media = document.createElement("div");
        media.className = "showcase-media";
        createMediaContent(project, media);

        const body = document.createElement("div");
        body.className = "showcase-body";

        const meta = document.createElement("div");
        meta.className = "showcase-meta";

        const badge = document.createElement("span");
        badge.className = "category-badge";
        badge.textContent = project.categoryLabel || project.category || "Project";
        meta.appendChild(badge);

        if (project.date) {
          const dateEl = document.createElement("span");
          dateEl.className = "showcase-date";
          dateEl.textContent = project.date;
          meta.appendChild(dateEl);
        }

        const title = document.createElement("h3");
        title.textContent = project.title;

        const desc = document.createElement("p");
        desc.textContent = project.description || "";

        body.appendChild(meta);
        body.appendChild(title);
        body.appendChild(desc);

        if (Array.isArray(project.tags) && project.tags.length > 0) {
          const tagRow = document.createElement("div");
          tagRow.className = "tag-row";
          project.tags.forEach((tagText) => {
            const span = document.createElement("span");
            span.textContent = tagText;
            tagRow.appendChild(span);
          });
          body.appendChild(tagRow);
        }

        const footer = document.createElement("div");
        footer.className = "showcase-footer";

        if (project.liveUrl) {
          const link = document.createElement("a");
          link.href = project.liveUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.className = "btn btn-primary btn-sm btn-full";
          link.textContent = `${project.liveLabel || "Visit Live Site"} `;
          link.appendChild(createExternalIcon());
          footer.appendChild(link);
        }

        if (project.id) {
          const secondary = document.createElement("div");
          secondary.className = "showcase-secondary-actions";

          const detailLink = document.createElement("a");
          detailLink.href = getRelativeProjectLink(project.id);
          detailLink.className = "showcase-detail-link";
          detailLink.textContent = "Open Project Link →";

          secondary.appendChild(detailLink);
          secondary.appendChild(createCopyButton(project.id, "Copy Link"));
          footer.appendChild(secondary);
        }

        body.appendChild(footer);
        card.appendChild(media);
        card.appendChild(body);
        allProjectsGrid.appendChild(card);
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter || "all";
        renderProjects(activeFilter);

        const nextUrl = new URL(window.location.href);
        if (activeFilter === "all") {
          nextUrl.searchParams.delete("category");
        } else {
          nextUrl.searchParams.set("category", activeFilter);
        }
        window.history.replaceState(null, "", nextUrl.toString());
      });
    });

    if (projectSearch) {
      projectSearch.addEventListener("input", (e) => {
        searchTerm = e.target.value || "";
        renderProjects(activeFilter);
      });
    }

    if (dismissNotFound) {
      dismissNotFound.addEventListener("click", () => {
        activeProjectId = "";
        if (spotlightNotFound) spotlightNotFound.hidden = true;
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.delete("project");
        window.history.replaceState(null, "", nextUrl.toString());
      });
    }

    renderProjects(activeFilter);
  }

  // ===== 7. Scroll Reveal Animation =====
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

  // ===== 8. Static Contact Form (Web3Forms) =====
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
