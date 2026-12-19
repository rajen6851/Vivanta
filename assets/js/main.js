/**
 * VIVANTA ARANYA — PL Group Exact Theme Interactions
 */

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SITE_CONFIG || {};
  const docs = Array.isArray(window.DOCUMENTS_CATALOG) ? window.DOCUMENTS_CATALOG : [];

  /* ------------------------------------------------------------------------
     1. Sticky Header, Scrollspy & PL Group Full-Screen Popup Drawer
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function updateHeaderScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 36);
    }
    const scrollPos = window.scrollY + 130;
    let activeId = "#home";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = `#${sec.id}`;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === activeId);
    });
  }

  window.addEventListener("scroll", updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  function setDrawerOpen(isOpen) {
    if (!menuToggleBtn || !mobileDrawer) return;
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
    mobileDrawer.classList.toggle("open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (menuToggleBtn && mobileDrawer) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = menuToggleBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     2. PL Group Hero Multi-Slide Crossfade & Progress Bars
     ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll("#heroSlider .hero-slide"));
  const heroDots = Array.from(document.querySelectorAll("#heroPagination .hero-dot"));
  let currentHeroIdx = 0;
  let heroTimer = null;

  function showHeroSlide(index) {
    if (!heroSlides.length) return;
    currentHeroIdx = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle("active", i === currentHeroIdx));
    heroDots.forEach((d, i) => {
      d.classList.remove("active");
      if (i === currentHeroIdx) {
        // Reflow so CSS progress bar animation restarts cleanly
        void d.offsetWidth;
        d.classList.add("active");
      }
    });
  }

  function startHeroAutoplay() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => showHeroSlide(currentHeroIdx + 1), 5000);
  }

  heroDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = parseInt(dot.getAttribute("data-slide") || "0", 10);
      showHeroSlide(idx);
      startHeroAutoplay();
    });
  });

  if (heroSlides.length > 1) {
    startHeroAutoplay();
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     4. Section 06 — Township Master Plan Viewer
     ------------------------------------------------------------------------ */
  const mpViewport = document.getElementById("masterPlanViewport");
  const mpZoomIn = document.getElementById("mpZoomIn");
  const mpZoomOut = document.getElementById("mpZoomOut");
  const mpReset = document.getElementById("mpReset");
  const mpFullscreen = document.getElementById("mpFullscreen");
  const mpDownloadBtn = document.getElementById("mpDownloadBtn");

  let mpScale = 1;
  let mpImgEl = null;

  function applyMpZoom() {
    if (mpImgEl) mpImgEl.style.transform = `scale(${mpScale.toFixed(2)})`;
  }

  function initMasterPlan() {
    if (!mpViewport) return;
    const mp = cfg.masterPlan || {};
    const hasImage = Boolean(mp.imagePath);
    const hasPdf = Boolean(mp.pdfPath);

    if (hasImage) {
      mpViewport.innerHTML = "";
      mpImgEl = document.createElement("img");
      mpImgEl.src = mp.imagePath;
      mpImgEl.alt = mp.caption || "Vivanta Aranya Township Master Plan";
      mpImgEl.className = "masterplan-img-el";
      mpViewport.appendChild(mpImgEl);
      [mpZoomIn, mpZoomOut, mpReset, mpFullscreen].forEach((b) => b && (b.disabled = false));
    } else if (hasPdf) {
      mpViewport.innerHTML = `<iframe src="${mp.pdfPath}#view=FitH" title="Vivanta Aranya Master Plan" style="width:100%;height:70vh;border:0;background:#fff;"></iframe>`;
      if (mpFullscreen) mpFullscreen.disabled = false;
      [mpZoomIn, mpZoomOut, mpReset].forEach((b) => b && (b.disabled = true));
    } else {
      [mpZoomIn, mpZoomOut, mpReset, mpFullscreen].forEach((b) => b && (b.disabled = true));
    }

    if (mpDownloadBtn) {
      const targetPath = mp.pdfPath || mp.imagePath;
      if (targetPath) {
        mpDownloadBtn.href = targetPath;
        mpDownloadBtn.setAttribute("download", mp.downloadFilename || "Vivanta-Aranya-Master-Plan.pdf");
        mpDownloadBtn.classList.remove("is-disabled");
      } else {
        mpDownloadBtn.removeAttribute("href");
        mpDownloadBtn.classList.add("is-disabled");
        mpDownloadBtn.addEventListener("click", (e) => {
          e.preventDefault();
          const plansSec = document.getElementById("plans-downloads");
          if (plansSec) plansSec.scrollIntoView({ behavior: "smooth" });
        });
      }
    }
  }

  if (mpZoomIn) mpZoomIn.addEventListener("click", () => { mpScale = Math.min(3, mpScale + 0.25); applyMpZoom(); });
  if (mpZoomOut) mpZoomOut.addEventListener("click", () => { mpScale = Math.max(0.75, mpScale - 0.25); applyMpZoom(); });
  if (mpReset) mpReset.addEventListener("click", () => { mpScale = 1; applyMpZoom(); });
  if (mpFullscreen) {
    mpFullscreen.addEventListener("click", () => {
      const mp = cfg.masterPlan || {};
      if (mp.imagePath || mp.pdfPath) {
        openDocViewer({
          name: mp.caption || "Township Master Plan",
          categoryLabel: "Master Plan",
          previewImagePath: mp.imagePath,
          pdfPath: mp.pdfPath,
          downloadFilename: mp.downloadFilename || "Vivanta-Aranya-Master-Plan.pdf"
        });
      }
    });
  }
  initMasterPlan();

  /* ------------------------------------------------------------------------
     5. Section 07 — PL Group Glassmorphic Split Villa Architecture (.section-13)
     ------------------------------------------------------------------------ */
  const archTabBtns = document.querySelectorAll(".journey-tab-btn");
  const archBgImgs = document.querySelectorAll(".journey-bg-img");
  const archProgressBar = document.getElementById("journeyProgressBar");
  const archCopyTitle = document.getElementById("archCopyTitle");
  const archCopyDesc = document.getElementById("archCopyDesc");

  const ARCH_COPY = {
    exteriors: {
      title: "01 · Villa Exterior Designs",
      desc: "Contemporary-classic limestone and timber facades framed by deep overhangs, double-height foyers, and private green setbacks across 80, 100, 112 & 150 sq.yd. residences."
    },
    ground: {
      title: "02 · Ground Floor Plans",
      desc: "Fluid social living spaces connecting formal drawing rooms, dining pavilions, kitchens, and private lawn sit-outs—exact original CAD/PDF drawings accessible in Plans & Downloads."
    },
    first: {
      title: "03 · First Floor Plans",
      desc: "Elevated bedroom sanctuaries featuring walk-in wardrobes, en-suite bathrooms, family lounges, and shaded terraces overlooking landscaped township avenues."
    },
    interiors: {
      title: "04 · Interior Layouts",
      desc: "Sunlit double-height volumes, natural marble and teak materiality, and calm indoor-outdoor sightlines crafted for refined multi-generational family living."
    },
    servant: {
      title: "05 · Servant Quarters",
      desc: "Select luxury estates integrate self-contained servant quarters with discreet side-yard circulation, preserving family privacy while supporting full-time hospitality."
    }
  };

  archTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-arch-tab");
      const idx = parseInt(btn.getAttribute("data-idx") || "0", 10);

      archTabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      archBgImgs.forEach((img) => img.classList.toggle("active", img.getAttribute("data-arch-bg") === key));

      if (archProgressBar) {
        archProgressBar.style.left = `${idx * 20}%`;
      }
      if (ARCH_COPY[key]) {
        if (archCopyTitle) archCopyTitle.textContent = ARCH_COPY[key].title;
        if (archCopyDesc) archCopyDesc.textContent = ARCH_COPY[key].desc;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Section 08 — Project Gallery (.section-7) & Lightbox
     ------------------------------------------------------------------------ */
  const galleryFilterBtns = document.querySelectorAll(".gallery-filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-card"));
  const lightboxModal = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let visibleGalleryItems = galleryItems;
  let currentLightboxIdx = 0;

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-gallery-filter");
      galleryFilterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      galleryItems.forEach((item) => {
        const match = filter === "all" || item.getAttribute("data-category") === filter;
        item.style.display = match ? "" : "none";
      });
      visibleGalleryItems = galleryItems.filter((item) => item.style.display !== "none");
    });
  });

  function showLightboxAt(index) {
    if (!visibleGalleryItems.length || !lightboxModal) return;
    currentLightboxIdx = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIdx];
    const img = item.querySelector("img");
    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.getAttribute("data-title") || "";
    if (lightboxCat) lightboxCat.textContent = item.getAttribute("data-label") || "";
  }

  function openLightbox(item) {
    if (!lightboxModal) return;
    const idx = visibleGalleryItems.indexOf(item);
    showLightboxAt(idx >= 0 ? idx : 0);
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => showLightboxAt(currentLightboxIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => showLightboxAt(currentLightboxIdx + 1));
  if (lightboxModal) lightboxModal.addEventListener("click", (e) => { if (e.target === lightboxModal) closeLightbox(); });

  /* ------------------------------------------------------------------------
     7. Section 09 — PROJECT PLANS & DOWNLOADS + PDF / Drawing Viewer
     ------------------------------------------------------------------------ */
  const docCatBtns = document.querySelectorAll(".doc-cat-btn");
  const plotSizeWrap = document.getElementById("plotSizeSubfilters");
  const plotSizeBtns = document.querySelectorAll(".plot-size-btn");
  const docSearchInput = document.getElementById("docSearchInput");
  const documentsContainer = document.getElementById("documentsContainer");
  const brochureBtn = document.getElementById("completeBrochureBtn");

  const docModal = document.getElementById("docViewerModal");
  const docModalTitle = document.getElementById("docModalTitle");
  const docModalCategory = document.getElementById("docModalCategory");
  const docModalStage = document.getElementById("docModalStage");
  const docZoomIn = document.getElementById("docZoomIn");
  const docZoomOut = document.getElementById("docZoomOut");
  const docZoomReset = document.getElementById("docZoomReset");
  const docModalDownload = document.getElementById("docModalDownload");
  const docModalClose = document.getElementById("docModalClose");

  let activeDocCategory = "all";
  let activePlotSize = "all";
  let activeSearchTerm = "";
  let docZoomScale = 1;
  let docZoomImgEl = null;

  function setupBrochureButton() {
    if (!brochureBtn) return;
    const br = cfg.completeBrochure || {};
    if (br.pdfPath) {
      brochureBtn.href = br.pdfPath;
      brochureBtn.setAttribute("download", br.downloadFilename || "Vivanta-Aranya-Brochure.pdf");
      brochureBtn.classList.remove("is-disabled");
    } else {
      brochureBtn.removeAttribute("href");
      brochureBtn.classList.add("is-disabled");
      brochureBtn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Complete Project Brochure PDF will download here once placed in assets/documents/complete-brochure/.");
      });
    }
  }

  function applyDocZoom() {
    if (docZoomImgEl) docZoomImgEl.style.transform = `scale(${docZoomScale.toFixed(2)})`;
  }

  function openDocViewer(doc) {
    if (!docModal || !docModalStage) return;
    docZoomScale = 1;
    docZoomImgEl = null;
    if (docModalTitle) docModalTitle.textContent = doc.name || "Project Document";
    if (docModalCategory) docModalCategory.textContent = doc.categoryLabel || doc.category || "Document";

    const downloadHref = doc.pdfPath || doc.previewImagePath || "";
    if (docModalDownload) {
      if (downloadHref) {
        docModalDownload.href = downloadHref;
        docModalDownload.setAttribute("download", doc.downloadFilename || "Vivanta-Aranya-Document");
        docModalDownload.style.display = "inline-flex";
      } else {
        docModalDownload.style.display = "none";
      }
    }

    docModalStage.innerHTML = "";
    const showImage = Boolean(doc.previewImagePath) && (!doc.pdfPath || doc.preferImagePreview);

    if (showImage) {
      docZoomImgEl = document.createElement("img");
      docZoomImgEl.src = doc.previewImagePath;
      docZoomImgEl.alt = doc.name || "Document preview";
      docModalStage.appendChild(docZoomImgEl);
      [docZoomIn, docZoomOut, docZoomReset].forEach((b) => b && (b.style.display = "inline-flex"));
    } else if (doc.pdfPath) {
      const iframe = document.createElement("iframe");
      iframe.src = `${doc.pdfPath}#toolbar=1&navpanes=0&view=FitH`;
      iframe.title = doc.name || "PDF Document Preview";
      docModalStage.appendChild(iframe);
      [docZoomIn, docZoomOut, docZoomReset].forEach((b) => b && (b.style.display = "none"));
    }

    docModal.classList.add("open");
    docModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDocViewer() {
    if (!docModal) return;
    docModal.classList.remove("open");
    docModal.setAttribute("aria-hidden", "true");
    if (docModalStage) docModalStage.innerHTML = "";
    document.body.style.overflow = "";
  }

  if (docZoomIn) docZoomIn.addEventListener("click", () => { docZoomScale = Math.min(3.5, docZoomScale + 0.25); applyDocZoom(); });
  if (docZoomOut) docZoomOut.addEventListener("click", () => { docZoomScale = Math.max(0.5, docZoomScale - 0.25); applyDocZoom(); });
  if (docZoomReset) docZoomReset.addEventListener("click", () => { docZoomScale = 1; applyDocZoom(); });
  if (docModalClose) docModalClose.addEventListener("click", closeDocViewer);
  if (docModal) docModal.addEventListener("click", (e) => { if (e.target === docModal) closeDocViewer(); });

  const CATEGORY_META = [
    {
      key: "master-plans",
      code: "Category A",
      title: "Township Master Plans",
      folder: "assets/documents/master-plans/",
      items: ["Complete Township Layout", "Residential Plot Layout", "Internal Road Layout", "Green Space Layout", "Site Development Plans"]
    },
    {
      key: "floor-plans",
      code: "Category B",
      title: "Residential Floor Plans",
      folder: "assets/documents/floor-plans/",
      items: ["80 SQ.YD. (Ground & First Floor)", "100 SQ.YD. (Ground & First Floor)", "112 SQ.YD. (Ground & First Floor)", "150 SQ.YD. (Ground & First Floor)"]
    },
    {
      key: "commercial-plans",
      code: "Category C",
      title: "Commercial Plans",
      folder: "assets/documents/commercial-plans/",
      items: ["Shop Layout", "Studio Apartment Layout", "Commercial Floor Plans", "Building Elevations"]
    },
    {
      key: "architectural-drawings",
      code: "Category D",
      title: "Architectural Drawings",
      folder: "assets/documents/architectural-drawings/",
      items: ["Entrance Gate Designs", "Villa Elevations", "Residential Building Designs", "Security Cabin Designs"]
    },
    {
      key: "location-maps",
      code: "Category E",
      title: "Location Documents",
      folder: "assets/documents/location-maps/",
      items: ["Project Location Map", "Connectivity Map", "Nearby Infrastructure Map"]
    }
  ];

  function renderDocuments() {
    if (!documentsContainer) return;

    if (plotSizeWrap) {
      plotSizeWrap.style.display = activeDocCategory === "floor-plans" || activeDocCategory === "all" ? "flex" : "none";
    }

    const filtered = docs.filter((d) => {
      const catMatch = activeDocCategory === "all" || d.category === activeDocCategory;
      const sizeMatch = activePlotSize === "all" || (d.plotSize && d.plotSize.toLowerCase() === activePlotSize.toLowerCase());
      const q = activeSearchTerm.trim().toLowerCase();
      const searchMatch =
        !q ||
        (d.name && d.name.toLowerCase().includes(q)) ||
        (d.sourceFile && d.sourceFile.toLowerCase().includes(q)) ||
        (d.projectTag && d.projectTag.toLowerCase().includes(q)) ||
        (d.categoryLabel && d.categoryLabel.toLowerCase().includes(q)) ||
        (d.description && d.description.toLowerCase().includes(q)) ||
        (d.plotSize && d.plotSize.toLowerCase().includes(q));
      return catMatch && sizeMatch && searchMatch;
    });

    if (filtered.length > 0) {
      const grid = document.createElement("div");
      grid.className = "documents-grid";
      filtered.forEach((doc) => {
        const card = document.createElement("article");
        card.className = "doc-card";
        const thumbHtml = doc.thumbnailPath
          ? `<img src="${doc.thumbnailPath}" alt="${doc.name}" loading="lazy">`
          : `<iframe src="${doc.pdfPath}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit" title="${doc.name}" loading="lazy"></iframe>`;
        const dlHref = doc.pdfPath || doc.previewImagePath || "";
        const dlName = doc.downloadFilename || "Vivanta-Aranya-Plan.pdf";
        card.innerHTML = `
          <div class="doc-thumb">
            ${thumbHtml}
            ${doc.projectTag ? `<span class="doc-project-badge">${doc.projectTag}</span>` : ""}
            ${doc.plotSize ? `<span class="doc-size-tag">${doc.plotSize}</span>` : ""}
          </div>
          <div class="doc-body">
            <div class="doc-cat">${doc.categoryLabel || doc.category}</div>
            <h3 class="doc-title">${doc.name}</h3>
            <p class="doc-desc">${doc.description || ""}</p>
            <div class="doc-btn-row">
              <button type="button" class="doc-action-btn doc-action-view">View Plan</button>
              <a href="${dlHref}" download="${dlName}" class="doc-action-btn doc-action-dl">Download PDF</a>
            </div>
          </div>
        `;
        card.querySelector(".doc-action-view").addEventListener("click", () => openDocViewer(doc));
        grid.appendChild(card);
      });
      documentsContainer.innerHTML = "";
      documentsContainer.appendChild(grid);
      return;
    }

    if (docs.length > 0) {
      documentsContainer.innerHTML = `
        <div class="docs-directory-panel" style="text-align:center;">
          <h3 class="pl-display" style="font-size:1.45rem;margin-bottom:0.5rem;">No Matching Documents Found</h3>
          <p class="description muted" style="margin-inline:auto;">Clear your search term or select "All Documents" to browse available plans.</p>
        </div>
      `;
      return;
    }

    const visibleCats = CATEGORY_META.filter((c) => activeDocCategory === "all" || c.key === activeDocCategory);
    const boxesHtml = visibleCats
      .map(
        (cat) => `
        <div class="docs-dir-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold);">${cat.code}</span>
            <span class="code-chip">${cat.folder}</span>
          </div>
          <h4>${cat.title}</h4>
          <ul>${cat.items.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>`
      )
      .join("");

    documentsContainer.innerHTML = `
      <div class="docs-directory-panel">
        <div class="docs-dir-head">
          <div>
            <div style="font-size:0.74rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--gold);margin-bottom:0.4rem;">Verified Document Repository</div>
            <h3 class="pl-display" style="font-size:1.6rem;margin-bottom:0.5rem;">Official PDFs &amp; Drawings Ready for Linking</h3>
            <p class="description muted" style="max-width:68ch;">
              Only verified Vivanta Aranya documents placed in <span class="code-chip">assets/documents/</span> and registered in <span class="code-chip">assets/js/documents-data.js</span> are displayed here, preserving original measurements and project ownership.
            </p>
          </div>
          <a href="#contact" class="button dark">
            <span>Request Drawings</span>
            <span class="icon-btn-container" aria-hidden="true">
              <span class="icon-btn-grid">
                <span class="arrow-cell"></span><span class="arrow-cell"></span><span class="arrow-cell"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M10 2H4M10 2V8"/></svg></span>
                <span class="arrow-cell"></span><span class="arrow-cell"></span><span class="arrow-cell"></span>
                <span class="arrow-cell"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M10 2H4M10 2V8"/></svg></span><span class="arrow-cell"></span><span class="arrow-cell"></span>
              </span>
            </span>
          </a>
        </div>
        <div class="docs-dir-grid">${boxesHtml}</div>
      </div>
    `;
  }

  docCatBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDocCategory = btn.getAttribute("data-doc-cat") || "all";
      docCatBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderDocuments();
    });
  });

  plotSizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePlotSize = btn.getAttribute("data-plot-size") || "all";
      plotSizeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderDocuments();
    });
  });

  if (docSearchInput) {
    docSearchInput.addEventListener("input", (e) => {
      activeSearchTerm = e.target.value || "";
      renderDocuments();
    });
  }

  setupBrochureButton();
  renderDocuments();

  /* ------------------------------------------------------------------------
     8. Location Hydration & Static-Safe Enquiry Dispatch
     ------------------------------------------------------------------------ */
  const locAddressEl = document.getElementById("locationAddressText");
  const locConnectivityEl = document.getElementById("locationConnectivityList");
  const locMapFrame = document.getElementById("locationMapFrame");

  if (locAddressEl && cfg.contact && cfg.contact.siteOffice) {
    locAddressEl.textContent = cfg.contact.siteOffice;
  }
  if (locConnectivityEl && cfg.location && Array.isArray(cfg.location.connectivityNotes)) {
    locConnectivityEl.innerHTML = cfg.location.connectivityNotes.map((n) => `<li>${n}</li>`).join("");
  }
  if (locMapFrame && cfg.location) {
    if (cfg.location.googleMapsEmbedUrl) {
      locMapFrame.innerHTML = `<iframe src="${cfg.location.googleMapsEmbedUrl}" loading="lazy" title="Vivanta Aranya Location Map"></iframe>`;
    } else if (cfg.location.locationMapImage) {
      locMapFrame.innerHTML = `<img src="${cfg.location.locationMapImage}" alt="Vivanta Aranya Location Map" loading="lazy">`;
    }
  }

  const enquiryForm = document.getElementById("enquiryForm");
  const formFeedback = document.getElementById("formFeedback");
  const whatsappDirectBtn = document.getElementById("whatsappDirectBtn");

  function buildWhatsAppUrl(name, phone, interest, message) {
    const cleanNum = (cfg.whatsappNumber || "").replace(/[^\d]/g, "");
    const text = [
      cfg.whatsappPrefillPrefix || "Hello Vivanta Aranya Team, I would like to enquire:",
      name ? `Name: ${name}` : "",
      phone ? `Mobile: ${phone}` : "",
      interest ? `Interested In: ${interest}` : "",
      message ? `Message: ${message}` : ""
    ].filter(Boolean).join("\n");
    const encoded = encodeURIComponent(text);
    return cleanNum ? `https://wa.me/${cleanNum}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  }

  function showFormMessage(type, text) {
    if (!formFeedback) return;
    formFeedback.className = `form-feedback visible ${type}`;
    formFeedback.textContent = text;
  }

  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName")?.value.trim();
      const phone = document.getElementById("mobileNumber")?.value.trim();
      const interest = document.getElementById("interestedIn")?.value;
      const msg = document.getElementById("enquiryMessage")?.value.trim();
      window.open(buildWhatsAppUrl(name, phone, interest, msg), "_blank", "noopener,noreferrer");
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("fullName")?.value.trim() || "";
      const phone = document.getElementById("mobileNumber")?.value.trim() || "";
      const interest = document.getElementById("interestedIn")?.value || "Plot";
      const message = document.getElementById("enquiryMessage")?.value.trim() || "";

      if (!name || !phone) {
        showFormMessage("error", "Please enter your Full Name and Mobile Number.");
        return;
      }

      if (cfg.formEndpoint) {
        try {
          const res = await fetch(cfg.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, phone, interest, message, project: "Vivanta Aranya" })
          });
          if (res.ok) {
            showFormMessage("success", "Thank you. Your enquiry has been submitted to the Vivanta Aranya advisory desk.");
            enquiryForm.reset();
          } else {
            showFormMessage("error", "Unable to submit via endpoint. Please use Chat on WhatsApp.");
          }
        } catch {
          showFormMessage("error", "Network error while sending. Please connect directly via WhatsApp.");
        }
      } else {
        window.open(buildWhatsAppUrl(name, phone, interest, message), "_blank", "noopener,noreferrer");
        showFormMessage("success", "Opening WhatsApp with your pre-filled Vivanta Aranya enquiry details.");
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeDocViewer();
      setDrawerOpen(false);
    } else if (lightboxModal && lightboxModal.classList.contains("open")) {
      if (e.key === "ArrowLeft") showLightboxAt(currentLightboxIdx - 1);
      if (e.key === "ArrowRight") showLightboxAt(currentLightboxIdx + 1);
    }
  });
});
