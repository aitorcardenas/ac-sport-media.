/* ==========================================================================
   AC SPORT MEDIA — Lógica de interfaz (Vanilla JS)
   ========================================================================== */

(() => {
  "use strict";

  const data = window.AC_DATA || {};
  const config = data.config || {};
  const galerias = Array.isArray(data.galerias) ? data.galerias : [];
  const coberturas = Array.isArray(data.coberturas) ? data.coberturas : [];
  const faqs = Array.isArray(data.faqs) ? data.faqs : [];
  const redes = Array.isArray(data.redes) ? data.redes : [];

  const MODALITY_LABELS = {
    velocidad: "Velocidad",
    "triple-salto": "Triple Salto",
    "lanzamiento-peso": "Lanzamiento de Peso",
    campeonato: "Campeonato"
  };

  let activeFilter = "todas";
  let currentLightboxItems = [];
  let currentLightboxIndex = 0;

  /* -------------------- UTILIDADES -------------------- */
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getModalityLabel(key) {
    return MODALITY_LABELS[key] || key;
  }

  function getAlbumPlatformLabel(url) {
    if (/flic\.kr|flickr\.com/i.test(url)) return "Flickr";
    return "Drive";
  }

  /* -------------------- HEADER Y MENÚ MÓVIL -------------------- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    const closeMenu = () => {
      if (!menuToggle || !mainNav) return;
      menuToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("is-open");
    };

    if (menuToggle && mainNav) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mainNav.classList.toggle("is-open", !expanded);
      });

      mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
      });
    }

    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  /* -------------------- TARJETAS DE MODALIDADES -------------------- */
  function initModalityCards() {
    const cards = document.querySelectorAll(".modality-card[data-modality]");
    const gallerySection = document.getElementById("galerias");

    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const modality = card.getAttribute("data-modality");
        setActiveFilter(modality);
        if (gallerySection) {
          gallerySection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  /* -------------------- GALERÍAS Y ESTADO VACÍO -------------------- */
  function renderEmptyState(filterKey) {
    const instagramUrl = config.instagramUrl || "https://www.instagram.com/ac_sportmedia/";
    const instagramHandle = config.instagramHandle || "@ac_sportmedia";
    const label = filterKey === "todas" || filterKey === "competicion"
      ? "esta sección"
      : getModalityLabel(filterKey);

    return `
      <article class="empty-state">
        <div class="empty-media">
          <img src="./assets/proximamente.jpg" alt="Próximamente nuevas galerías" loading="lazy" onerror="this.parentElement.classList.add('img-fallback')">
          <div class="media-fallback" aria-hidden="true">
            <span class="media-fallback-title">PRÓXIMAMENTE</span>
            <span class="media-fallback-sub">AC Sport Media</span>
          </div>
        </div>
        <div class="empty-body">
          <span class="badge-pulsing">
            <span class="pulse-dot" aria-hidden="true"></span>
            En preparación
          </span>
          <h3 class="empty-title">PRÓXIMAMENTE</h3>
          <p class="empty-text">
            Estamos seleccionando y editando el material fotográfico de <strong>${escapeHtml(label)}</strong>.
            Mientras tanto, síguenos en Instagram para ver los primeros avances.
          </p>
          <a href="${escapeHtml(instagramUrl)}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
            Seguir a ${escapeHtml(instagramHandle)}
          </a>
        </div>
      </article>
    `;
  }

  function renderGalleryCard(item, index) {
    const badge = getModalityLabel(item.modalidad);
    const hasDrive = Boolean(item.driveUrl && item.driveUrl.trim());

    return `
      <article class="gallery-card">
        <div class="gallery-thumb" data-lightbox-index="${index}" style="cursor: pointer;">
          <img src="${escapeHtml(item.imagen)}" alt="${escapeHtml(item.titulo)}" loading="lazy" onerror="this.parentElement.classList.add('img-fallback')">
          <div class="media-fallback" aria-hidden="true">
            <span class="media-fallback-title">${escapeHtml(badge)}</span>
            <span class="media-fallback-sub">AC Sport Media</span>
          </div>
          <span class="gallery-badge">${escapeHtml(badge)}</span>
        </div>

        <div class="gallery-body">
          <span class="gallery-meta">${escapeHtml(item.competicion)} · ${escapeHtml(item.fecha)}</span>
          <h3 class="gallery-title">${escapeHtml(item.titulo)}</h3>
          <p class="gallery-desc">${escapeHtml(item.descripcion)}</p>
          ${hasDrive ? `
            <div class="gallery-footer">
              <a class="gallery-link" data-album-link-index="${index}" href="${escapeHtml(item.driveUrl)}" target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Álbum ${getAlbumPlatformLabel(item.driveUrl)}
              </a>
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }

  const UNLOCKED_STORAGE_KEY = "ac_unlocked_albums";

  function getUnlockedAlbums() {
    window._unlockedAlbums = window._unlockedAlbums || new Set();
    try {
      const saved = sessionStorage.getItem(UNLOCKED_STORAGE_KEY);
      if (saved) {
        JSON.parse(saved).forEach((key) => window._unlockedAlbums.add(key));
      }
    } catch (_) {
      // Ignore storage errors
    }
    return window._unlockedAlbums;
  }

  function getAlbumLockKey(item) {
    return item ? (item.id || item.titulo) : "";
  }

  function isAlbumUnlocked(item) {
    if (!item || !item.password) return true;
    const unlocked = getUnlockedAlbums();
    return unlocked.has(getAlbumLockKey(item)) || unlocked.has(item.titulo);
  }

  function markAlbumUnlocked(item) {
    if (!item) return;
    const unlocked = getUnlockedAlbums();
    const key = getAlbumLockKey(item);
    if (key) unlocked.add(key);
    try {
      sessionStorage.setItem(UNLOCKED_STORAGE_KEY, JSON.stringify(Array.from(unlocked)));
    } catch (_) {
      // Ignore storage errors
    }
  }

  let passwordModalState = null;

  function closePasswordModal() {
    const modal = document.getElementById("passwordModal");
    if (!modal) return;
    modal.hidden = true;
    passwordModalState = null;
  }

  function initPasswordModal() {
    const modal = document.getElementById("passwordModal");
    const backdrop = document.getElementById("passwordModalBackdrop");
    const closeBtn = document.getElementById("passwordModalClose");
    const cancelBtn = document.getElementById("passwordModalCancel");
    const form = document.getElementById("passwordModalForm");
    const input = document.getElementById("passwordModalInput");
    const toggleBtn = document.getElementById("passwordModalToggle");
    const errorEl = document.getElementById("passwordModalError");

    if (!modal || !form || !input) return;

    const handleClose = () => closePasswordModal();
    if (backdrop) backdrop.addEventListener("click", handleClose);
    if (closeBtn) closeBtn.addEventListener("click", handleClose);
    if (cancelBtn) cancelBtn.addEventListener("click", handleClose);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        toggleBtn.textContent = isPassword ? "Ocultar" : "Mostrar";
      });
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!passwordModalState) return;
      const entered = input.value.trim();
      if (entered !== passwordModalState.item.password) {
        if (errorEl) {
          errorEl.textContent = "Contraseña incorrecta.";
          errorEl.hidden = false;
        }
        input.select();
        return;
      }

      const { item, onSuccess } = passwordModalState;
      markAlbumUnlocked(item);
      closePasswordModal();
      if (typeof onSuccess === "function") onSuccess();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closePasswordModal();
      }
    });
  }

  function requireAlbumPassword(item, onSuccess) {
    if (isAlbumUnlocked(item)) {
      onSuccess();
      return;
    }

    const modal = document.getElementById("passwordModal");
    const albumEl = document.getElementById("passwordModalAlbum");
    const input = document.getElementById("passwordModalInput");
    const toggleBtn = document.getElementById("passwordModalToggle");
    const errorEl = document.getElementById("passwordModalError");

    if (!modal || !input) {
      const entered = window.prompt(`Introduce la contraseña para abrir "${item.titulo}":`);
      if (entered === null) return;
      if (entered.trim() !== item.password) {
        window.alert("Contraseña incorrecta.");
        return;
      }
      markAlbumUnlocked(item);
      onSuccess();
      return;
    }

    passwordModalState = { item, onSuccess };
    if (albumEl) albumEl.textContent = item.titulo;
    input.value = "";
    input.type = "password";
    if (toggleBtn) toggleBtn.textContent = "Mostrar";
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
    modal.hidden = false;
    window.setTimeout(() => input.focus(), 10);
  }

  function renderGallery() {
    const container = document.getElementById("galleryContainer");
    if (!container) return;

    const filtered = activeFilter === "todas" || activeFilter === "competicion"
      ? galerias
      : galerias.filter((item) => item.modalidad === activeFilter);

    currentLightboxItems = filtered;

    if (filtered.length === 0) {
      container.innerHTML = renderEmptyState(activeFilter);
      return;
    }

    if (activeFilter === "competicion") {
      const groups = new Map();
      filtered.forEach((item, globalIdx) => {
        const key = item.competicion || "Otras Competiciones";
        if (!groups.has(key)) {
          groups.set(key, { fecha: item.fecha || "", entries: [] });
        }
        groups.get(key).entries.push({ item, globalIdx });
      });

      let html = "";
      groups.forEach((group, compName) => {
        html += `
          <div class="competition-group">
            <div class="competition-group-header">
              <h3 class="competition-group-title">${escapeHtml(compName)}</h3>
              <span class="competition-group-date">${escapeHtml(group.fecha)}</span>
            </div>
            <div class="gallery-grid">
              ${group.entries.map(({ item, globalIdx }) => renderGalleryCard(item, globalIdx)).join("")}
            </div>
          </div>
        `;
      });
      container.innerHTML = html;
    } else {
      container.innerHTML = `
        <div class="gallery-grid">
          ${filtered.map((item, idx) => renderGalleryCard(item, idx)).join("")}
        </div>
      `;
    }

    container.querySelectorAll("[data-lightbox-index]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const idx = Number(trigger.getAttribute("data-lightbox-index"));
        const item = filtered[idx];

        requireAlbumPassword(item, () => {
          const apiKey = data.config && data.config.googleDriveApiKey ? data.config.googleDriveApiKey.trim() : "";
          const folderId = item ? extractDriveFolderId(item.driveUrl) : "";

          if (apiKey && folderId) {
            openDriveAlbumModal(item, folderId, apiKey);
          } else if (item && Array.isArray(item.fotos) && item.fotos.length > 0) {
            openLocalAlbumModal(item);
          } else {
            currentLightboxItems = filtered;
            openLightbox(idx);
          }
        });
      });
    });

    container.querySelectorAll("[data-album-link-index]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const idx = Number(link.getAttribute("data-album-link-index"));
        const item = filtered[idx];
        if (!item || !item.password || isAlbumUnlocked(item)) return;

        event.preventDefault();
        requireAlbumPassword(item, () => {
          window.open(link.href, "_blank", "noopener,noreferrer");
        });
      });
    });
  }

  function setActiveFilter(filterKey) {
    activeFilter = filterKey;
    document.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-filter") === filterKey;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    renderGallery();
  }

  function initFilters() {
    document.querySelectorAll(".filter-btn[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setActiveFilter(btn.getAttribute("data-filter"));
      });
    });
    renderGallery();
  }

  function renderAlbumGrid(body, albumItems) {
    body.innerHTML = `
      <div class="album-photo-grid">
        ${albumItems.map((photo, i) => `
          <article class="album-photo-card">
            <button type="button" class="album-photo-thumb" data-album-photo-index="${i}" aria-label="Ampliar ${escapeHtml(photo.titulo)}">
              <img src="${escapeHtml(photo.thumb || photo.imagen)}" alt="${escapeHtml(photo.titulo)}" loading="lazy">
            </button>
            <div class="album-photo-footer">
              <span class="album-photo-name" title="${escapeHtml(photo.titulo)}">${escapeHtml(photo.titulo)}</span>
              <a class="album-photo-dl" href="${escapeHtml(photo.downloadUrl || photo.imagen)}" ${photo.downloadUrl ? 'target="_blank"' : ''} rel="noopener noreferrer" download>Descargar</a>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    body.querySelectorAll("[data-album-photo-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const photoIdx = Number(btn.getAttribute("data-album-photo-index"));
        currentLightboxItems = albumItems;
        openLightbox(photoIdx);
      });
    });
  }

  function openLocalAlbumModal(item) {
    const modal = document.getElementById("albumModal");
    const badge = document.getElementById("albumModalBadge");
    const title = document.getElementById("albumModalTitle");
    const driveLink = document.getElementById("albumModalDriveLink");
    const body = document.getElementById("albumModalBody");
    if (!modal || !body) return;

    badge.textContent = `${getModalityLabel(item.modalidad)} · ${item.fecha}`;
    title.textContent = item.titulo;
    if (item.driveUrl) {
      driveLink.href = item.driveUrl;
      driveLink.classList.remove("is-hidden");
    } else {
      driveLink.classList.add("is-hidden");
    }

    const albumItems = item.fotos.map((src) => {
      const fileName = src.split("/").pop() || "foto";
      return {
        titulo: fileName.replace(/\.[^.]+$/, ""),
        modalidad: item.modalidad,
        fecha: item.fecha,
        competicion: item.competicion,
        descripcion: item.titulo,
        imagen: src,
        thumb: src,
        driveUrl: item.driveUrl
      };
    });

    renderAlbumGrid(body, albumItems);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  /* -------------------- ÁLBUM GOOGLE DRIVE -------------------- */
  const driveAlbumCache = new Map();

  function extractDriveFolderId(url) {
    if (!url || typeof url !== "string") return "";
    const match = url.match(/drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\/([a-zA-Z0-9_-]+)/i);
    return match ? match[1] : "";
  }

  async function fetchDriveFolderImages(folderId, apiKey) {
    if (driveAlbumCache.has(folderId)) {
      return driveAlbumCache.get(folderId);
    }

    const q = `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`;
    const endpoint = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,thumbnailLink,mimeType)&pageSize=100&orderBy=name&key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`Error al cargar el álbum (${res.status})`);
    }
    const json = await res.json();
    const rawFiles = Array.isArray(json.files) ? json.files : [];
    const webImages = rawFiles.filter((f) => !/\.nef$/i.test(f.name) && f.mimeType !== "image/nef");
    const files = webImages.length > 0 ? webImages : rawFiles;
    driveAlbumCache.set(folderId, files);
    return files;
  }

  async function openDriveAlbumModal(item, folderId, apiKey) {
    const modal = document.getElementById("albumModal");
    const badge = document.getElementById("albumModalBadge");
    const title = document.getElementById("albumModalTitle");
    const driveLink = document.getElementById("albumModalDriveLink");
    const body = document.getElementById("albumModalBody");
    if (!modal || !body) return;

    badge.textContent = `${getModalityLabel(item.modalidad)} · ${item.fecha}`;
    title.textContent = item.titulo;
    if (item.driveUrl) {
      driveLink.href = item.driveUrl;
      driveLink.classList.remove("is-hidden");
    } else {
      driveLink.classList.add("is-hidden");
    }

    body.innerHTML = `<p class="album-status">Cargando fotos del álbum...</p>`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    try {
      const files = await fetchDriveFolderImages(folderId, apiKey);
      if (files.length === 0) {
        body.innerHTML = `<p class="album-status">No se encontraron imágenes en esta carpeta de Google Drive.</p>`;
        return;
      }

      const albumItems = files.map((file) => {
        const fallbackThumb = `https://drive.google.com/thumbnail?id=${file.id}&sz=w600`;
        const thumbUrl = file.thumbnailLink || fallbackThumb;
        const fullUrl = `https://drive.google.com/thumbnail?id=${file.id}&sz=w1600`;
        return {
          titulo: file.name.replace(/\.[^.]+$/, ""),
          modalidad: item.modalidad,
          fecha: item.fecha,
          competicion: item.competicion,
          descripcion: item.titulo,
          imagen: fullUrl,
          thumb: thumbUrl,
          fallbackThumb,
          downloadUrl: `https://drive.google.com/uc?export=download&id=${file.id}`,
          driveUrl: item.driveUrl
        };
      });

      body.innerHTML = `
        <div class="album-photo-grid">
          ${albumItems.map((photo, i) => `
            <article class="album-photo-card">
              <button type="button" class="album-photo-thumb" data-album-photo-index="${i}" aria-label="Ampliar ${escapeHtml(photo.titulo)}">
                <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.titulo)}" loading="lazy" referrerpolicy="no-referrer" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${escapeHtml(photo.fallbackThumb)}';}">
              </button>
              <div class="album-photo-footer">
                <span class="album-photo-name" title="${escapeHtml(photo.titulo)}">${escapeHtml(photo.titulo)}</span>
                <a class="album-photo-dl" href="${escapeHtml(photo.downloadUrl)}" target="_blank" rel="noopener noreferrer" download>Descargar</a>
              </div>
            </article>
          `).join("")}
        </div>
      `;

      body.querySelectorAll("[data-album-photo-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const photoIdx = Number(btn.getAttribute("data-album-photo-index"));
          currentLightboxItems = albumItems;
          openLightbox(photoIdx);
        });
      });
    } catch (err) {
      body.innerHTML = `<p class="album-status">No se pudieron cargar las fotos directamente (${escapeHtml(err.message)}). Puedes abrir el álbum en Drive desde el botón superior.</p>`;
    }
  }

  function closeAlbumModal() {
    const modal = document.getElementById("albumModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) {
      document.body.style.overflow = "";
    }
  }

  function initAlbumModal() {
    const closeBtn = document.getElementById("albumModalClose");
    const backdrop = document.getElementById("albumModalBackdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeAlbumModal);
    if (backdrop) backdrop.addEventListener("click", closeAlbumModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAlbumModal();
    });
  }

  /* -------------------- VISOR LIGHTBOX -------------------- */
  function openLightbox(index) {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || currentLightboxItems.length === 0) return;

    currentLightboxIndex = (index + currentLightboxItems.length) % currentLightboxItems.length;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) return;

    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (currentLightboxItems.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex + delta + currentLightboxItems.length) % currentLightboxItems.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const item = currentLightboxItems[currentLightboxIndex];
    if (!item) return;

    const img = document.getElementById("lightboxImg");
    const badge = document.getElementById("lightboxBadge");
    const title = document.getElementById("lightboxTitle");
    const sub = document.getElementById("lightboxSub");
    const counter = document.getElementById("lightboxCounter");
    const downloadBtn = document.getElementById("lightboxDownloadBtn");
    const driveLink = document.getElementById("lightboxDriveLink");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    img.src = item.imagen;
    img.alt = item.titulo;
    badge.textContent = `${getModalityLabel(item.modalidad)} · ${item.fecha}`;
    title.textContent = item.titulo;
    sub.textContent = `${item.competicion} — ${item.descripcion}`;
    counter.textContent = `${currentLightboxIndex + 1} / ${currentLightboxItems.length}`;

    const dlUrl = item.downloadUrl || item.imagen;
    if (downloadBtn && dlUrl) {
      downloadBtn.href = dlUrl;
      if (item.downloadUrl) {
        downloadBtn.setAttribute("target", "_blank");
      } else {
        downloadBtn.removeAttribute("target");
      }
      downloadBtn.classList.remove("is-hidden");
    } else if (downloadBtn) {
      downloadBtn.classList.add("is-hidden");
    }

    if (item.driveUrl && item.driveUrl.trim()) {
      driveLink.href = item.driveUrl;
      driveLink.textContent = `Abrir álbum en ${getAlbumPlatformLabel(item.driveUrl)}`;
      driveLink.classList.remove("is-hidden");
    } else {
      driveLink.classList.add("is-hidden");
    }

    const showArrows = currentLightboxItems.length > 1;
    prevBtn.classList.toggle("is-hidden", !showArrows);
    nextBtn.classList.toggle("is-hidden", !showArrows);
  }

  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    if (!lightbox) return;

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => stepLightbox(-1));
    nextBtn.addEventListener("click", () => stepLightbox(1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* -------------------- PRÓXIMAS COBERTURAS -------------------- */
  function renderCoverages() {
    const list = document.getElementById("coverageList");
    if (!list) return;

    if (coberturas.length === 0) {
      list.innerHTML = `
        <div class="empty-inline-card">
          <p class="empty-inline-title">¿Compites este fin de semana?</p>
          <p class="empty-inline-text">Avísanos en el formulario para cubrir tu prueba.</p>
          <a href="#contacto" class="btn btn-outline btn-sm" data-preselect-reason="cobertura">Avisar de competición</a>
        </div>
      `;
      return;
    }

    list.innerHTML = coberturas.map((item) => {
      const tags = Array.isArray(item.pruebas)
        ? item.pruebas.map((p) => `<span class="coverage-tag">${escapeHtml(p)}</span>`).join("")
        : "";

      const thumbHtml = item.imagen
        ? `<div class="coverage-thumb"><img src="${escapeHtml(item.imagen)}" alt="${escapeHtml(item.competicion)}" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:10px;margin-bottom:14px;"></div>`
        : "";

      return `
        <article class="coverage-card">
          ${thumbHtml}
          <div class="coverage-top">
            <span class="coverage-date">${escapeHtml(item.fecha)}</span>
            <span class="coverage-status">${escapeHtml(item.estado || "Próximamente")}</span>
          </div>
          <h3 class="coverage-title">${escapeHtml(item.competicion)}</h3>
          <p class="coverage-place">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            ${escapeHtml(item.lugar)}
          </p>
          <div class="coverage-tags">${tags}</div>
        </article>
      `;
    }).join("");
  }

  /* -------------------- FAQ (ACORDEÓN) -------------------- */
  function renderFaq() {
    const list = document.getElementById("faqList");
    if (!list) return;

    list.innerHTML = faqs.map((item, idx) => `
      <article class="faq-item${idx === 0 ? " is-open" : ""}">
        <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${escapeHtml(item.pregunta)}</span>
          <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="faq-panel">
          <div class="faq-panel-inner">
            <p class="faq-answer">${escapeHtml(item.respuesta)}</p>
          </div>
        </div>
      </article>
    `).join("");

    list.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".faq-item");
        const isOpen = item.classList.contains("is-open");

        list.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("is-open");
          other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* -------------------- REDES Y FORMULARIO -------------------- */
  function getSocialIcon(tipo) {
    if (tipo === "instagram") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;
    }
    if (tipo === "email") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
  }

  function renderSocials() {
    const container = document.getElementById("socialLinks");
    if (!container) return;

    const otherChannels = redes.filter((red) => red.tipo !== "instagram");
    container.innerHTML = otherChannels.map((red) => {
      const isExternal = /^https?:\/\//i.test(red.url);
      return `
        <a href="${escapeHtml(red.url)}"
           class="social-card${red.destacada ? " social-card--primary" : ""}"
           ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}>
          <span class="social-card-left">
            <span class="social-icon-box">${getSocialIcon(red.tipo)}</span>
            <span>
              <span class="social-label">${escapeHtml(red.nombre)}</span>
              <span class="social-handle">${escapeHtml(red.usuario)}</span>
            </span>
          </span>
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      `;
    }).join("");
  }

  function initContactForm() {
    const form = document.getElementById("photoRequestForm");
    const feedback = document.getElementById("formFeedback");
    const submitBtn = document.getElementById("submitFormBtn");
    const googleFormsBtn = document.getElementById("googleFormsBtn");
    const googleFormsWrap = document.getElementById("googleFormsWrap");
    const reasonSelect = document.getElementById("contactReason");

    const protectedAlbumField = document.getElementById("protectedAlbumField");
    const protectedAlbumSelect = document.getElementById("protectedAlbumSelect");
    const athleteNameField = document.getElementById("athleteNameField");
    const athleteNameLabel = document.getElementById("athleteNameLabel");
    const athleteClubField = document.getElementById("athleteClubField");
    const athleteClubLabel = document.getElementById("athleteClubLabel");
    const competitionInfoField = document.getElementById("competitionInfoField");
    const eventTypeField = document.getElementById("eventTypeField");
    const eventTimeField = document.getElementById("eventTimeField");
    const bibDetailsField = document.getElementById("bibDetailsField");
    const bibDetailsLabel = document.getElementById("bibDetailsLabel");

    if (googleFormsBtn && config.googleFormsUrl && config.googleFormsUrl.trim()) {
      googleFormsBtn.href = config.googleFormsUrl.trim();
      if (googleFormsWrap) {
        googleFormsWrap.classList.remove("is-hidden");
      } else {
        googleFormsBtn.classList.remove("is-hidden");
      }
    }

    if (!form) return;

    if (protectedAlbumSelect) {
      const protectedAlbums = galerias.filter((item) => item && item.password);
      protectedAlbums.forEach((item) => {
        const option = document.createElement("option");
        option.value = item.titulo;
        option.textContent = item.competicion && item.competicion !== item.titulo
          ? `${item.titulo} (${item.competicion})`
          : item.titulo;
        protectedAlbumSelect.appendChild(option);
      });
    }

    const toggleField = (fieldEl, visible, isRequired) => {
      if (!fieldEl) return;
      fieldEl.classList.toggle("is-hidden", !visible);
      const control = fieldEl.querySelector("input, select, textarea");
      if (control) {
        control.disabled = !visible;
        control.required = Boolean(visible && isRequired);
      }
    };

    const applyReasonMode = (reason) => {
      if (reason === "clave") {
        toggleField(protectedAlbumField, true, true);
        toggleField(athleteNameField, true, true);
        if (athleteNameLabel) athleteNameLabel.textContent = "Nombre y apellidos *";
        toggleField(athleteClubField, false, false);
        toggleField(competitionInfoField, false, false);
        toggleField(eventTypeField, false, false);
        toggleField(eventTimeField, false, false);
        toggleField(bibDetailsField, true, false);
        if (bibDetailsLabel) bibDetailsLabel.textContent = "Dorsal / Club / Prueba (opcional)";
      } else if (reason === "cobertura") {
        toggleField(protectedAlbumField, false, false);
        toggleField(athleteNameField, true, true);
        if (athleteNameLabel) athleteNameLabel.textContent = "Nombre o responsable *";
        toggleField(athleteClubField, true, true);
        if (athleteClubLabel) athleteClubLabel.textContent = "Club u organización *";
        toggleField(competitionInfoField, true, true);
        toggleField(eventTypeField, false, false);
        toggleField(eventTimeField, false, false);
        toggleField(bibDetailsField, true, false);
        if (bibDetailsLabel) bibDetailsLabel.textContent = "Detalles del evento o pruebas a cubrir (opcional)";
      } else {
        toggleField(protectedAlbumField, false, false);
        toggleField(athleteNameField, true, true);
        if (athleteNameLabel) athleteNameLabel.textContent = "Nombre del atleta *";
        toggleField(athleteClubField, true, true);
        if (athleteClubLabel) athleteClubLabel.textContent = "Club *";
        toggleField(competitionInfoField, true, true);
        toggleField(eventTypeField, true, true);
        toggleField(eventTimeField, true, true);
        toggleField(bibDetailsField, true, true);
        if (bibDetailsLabel) bibDetailsLabel.textContent = "Número de dorsal y color de camiseta *";
      }
    };

    if (reasonSelect) {
      applyReasonMode(reasonSelect.value);
      reasonSelect.addEventListener("change", () => {
        applyReasonMode(reasonSelect.value);
      });
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-preselect-reason]");
      if (!trigger || !reasonSelect) return;
      const targetReason = trigger.getAttribute("data-preselect-reason");
      if (!targetReason) return;

      reasonSelect.value = targetReason;
      applyReasonMode(targetReason);

      const contactSection = document.getElementById("contacto");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (targetReason === "clave" && protectedAlbumSelect) {
        window.setTimeout(() => protectedAlbumSelect.focus({ preventScroll: true }), 450);
      }
    });

    if (config.formspreeEndpoint && config.formspreeEndpoint.trim()) {
      form.action = config.formspreeEndpoint.trim();
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      feedback.className = "form-feedback";
      feedback.textContent = "";

      if (!form.checkValidity()) {
        feedback.classList.add("is-error");
        feedback.textContent = "Por favor, completa todos los campos obligatorios marcados con *.";
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const customEndpoint = (config.formspreeEndpoint || "").trim();
      const targetEmail = (config.contactEmail || "aitorsportmedia@gmail.com").trim();
      const endpoint = customEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`;
      const currentReason = reasonSelect ? reasonSelect.value : "fotos";

      const subjectByReason = {
        fotos: "Nueva solicitud de fotos - AC Sport Media",
        clave: "Solicitud de contraseña de álbum - AC Sport Media",
        cobertura: "Solicitud de cobertura de evento - AC Sport Media"
      };

      const formData = new FormData(form);
      if (!customEndpoint) {
        formData.append("_subject", subjectByReason[currentReason] || subjectByReason.fotos);
        formData.append("_template", "table");
      }

      submitBtn.disabled = true;
      feedback.classList.add("is-info");
      feedback.textContent = "Enviando solicitud...";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });

        const result = await response.json().catch(() => ({}));
        if (response.ok && result.success !== "false") {
          form.reset();
          if (reasonSelect) {
            reasonSelect.value = "fotos";
            applyReasonMode("fotos");
          }
          feedback.className = "form-feedback is-success";
          feedback.textContent = currentReason === "clave"
            ? "¡Solicitud enviada! Te enviaremos la contraseña del álbum lo antes posible."
            : "¡Solicitud enviada! Te avisaremos lo antes posible.";
        } else {
          throw new Error("Error en el envío");
        }
      } catch {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "No se pudo enviar ahora mismo. Escríbenos por Instagram a " + (config.instagramHandle || "@AC_SportMedia") + ".";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  function renderLatestFallback(grid, message) {
    grid.classList.add("latest-photo-grid--empty");
    grid.innerHTML = `
      <div class="empty-inline-card">
        <p class="empty-inline-title">Últimas galerías en preparación</p>
        <p class="empty-inline-text">${escapeHtml(message)}</p>
        <a href="#galerias" class="btn btn-outline btn-sm">Explorar galerías</a>
      </div>
    `;
  }

  async function renderLatestGallery() {
    const grid = document.getElementById("latestGalleryGrid");
    const subtitle = document.getElementById("latestGallerySubtitle");
    if (!grid) return;

    if (!Array.isArray(galerias) || galerias.length === 0) {
      renderLatestFallback(grid, "Estamos preparando las próximas galerías. Vuelve pronto o síguenos en Instagram para ver los avances.");
      return;
    }

    const latest = galerias.find((item) => item.id === "esp-sub18-cas") || galerias[galerias.length - 1];
    if (subtitle) {
      subtitle.textContent = `Selección aleatoria: ${latest.titulo}.`;
    }

    const apiKey = data.config && data.config.googleDriveApiKey ? data.config.googleDriveApiKey.trim() : "";
    const folderId = extractDriveFolderId(latest.driveUrl);

    let photos = [];
    try {
      if (apiKey && folderId) {
        const files = await fetchDriveFolderImages(folderId, apiKey);
        photos = files.map((file) => {
          const largeThumb = `https://drive.google.com/thumbnail?id=${file.id}&sz=w1200`;
          const fallbackThumb = file.thumbnailLink || `https://drive.google.com/thumbnail?id=${file.id}&sz=w600`;
          return {
            titulo: file.name.replace(/\.[^.]+$/, ""),
            modalidad: latest.modalidad,
            fecha: latest.fecha,
            competicion: latest.competicion,
            descripcion: latest.titulo,
            imagen: `https://drive.google.com/thumbnail?id=${file.id}&sz=w1600`,
            thumb: largeThumb,
            fallbackThumb,
            downloadUrl: `https://drive.google.com/uc?export=download&id=${file.id}`,
            driveUrl: latest.driveUrl
          };
        });
      } else if (Array.isArray(latest.fotos) && latest.fotos.length > 0) {
        photos = latest.fotos.map((src, idx) => ({
          titulo: `${latest.titulo} · ${idx + 1}`,
          modalidad: latest.modalidad,
          fecha: latest.fecha,
          competicion: latest.competicion,
          descripcion: latest.titulo,
          imagen: src,
          thumb: src,
          fallbackThumb: src,
          downloadUrl: src,
          driveUrl: latest.driveUrl
        }));
      }
    } catch (_) {
      // Fallback: use local gallery cover images so the 5-photo bento grid stays visible
      photos = [];
    }

    let usingCoverFallback = false;
    if (photos.length === 0) {
      const coverItems = galerias.filter((item) => item && item.imagen);
      if (coverItems.length === 0) {
        renderLatestFallback(grid, "Todavía no hay fotos destacadas en este álbum. Explora el resto de competiciones publicadas.");
        return;
      }
      usingCoverFallback = true;
      photos = coverItems.map((item) => ({
        titulo: item.titulo,
        modalidad: item.modalidad,
        fecha: item.fecha,
        competicion: item.competicion,
        descripcion: item.descripcion || item.titulo,
        imagen: item.imagen,
        thumb: item.imagen,
        fallbackThumb: item.imagen,
        downloadUrl: item.imagen,
        driveUrl: item.driveUrl,
        albumRef: item
      }));
      if (subtitle) {
        subtitle.textContent = "Selección destacada de las últimas competiciones publicadas.";
      }
    }

    grid.classList.remove("latest-photo-grid--empty");

    const shuffled = photos.slice();
    if (!usingCoverFallback) {
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
    }
    const sample = shuffled.slice(0, Math.min(5, shuffled.length));

    grid.innerHTML = sample.map((photo, i) => `
      <button type="button" class="latest-photo-card" data-latest-photo-index="${i}" aria-label="Ampliar ${escapeHtml(photo.titulo)}">
        <img src="${escapeHtml(photo.thumb)}" alt="${escapeHtml(photo.titulo)}" loading="lazy" referrerpolicy="no-referrer" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${escapeHtml(photo.fallbackThumb)}';}">
      </button>
    `).join("");

    grid.querySelectorAll("[data-latest-photo-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const photoIdx = Number(btn.getAttribute("data-latest-photo-index"));
        const targetAlbum = usingCoverFallback ? sample[photoIdx].albumRef : latest;
        requireAlbumPassword(targetAlbum, () => {
          currentLightboxItems = sample;
          openLightbox(photoIdx);
        });
      });
    });
  }

  /* -------------------- INICIALIZACIÓN -------------------- */
  function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initNavigation();
    initPasswordModal();
    initModalityCards();
    initFilters();
    initAlbumModal();
    initLightbox();
    renderCoverages();
    renderLatestGallery();
    renderFaq();
    renderSocials();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
