// ================================
// DYNAMIC MENU LOAD & TOGGLE
// ================================
if (document.getElementById("menu-placeholder")) {
  fetch("menu.html")
    .then(response => response.text())
    .then(data => {
      document.getElementById("menu-placeholder").innerHTML = data;

      const hamburgerMenu = document.getElementById('hamburgerMenu');
      const dropdown = document.getElementById('dropdownMenu');

      if (hamburgerMenu && dropdown) {
        hamburgerMenu.addEventListener('click', function (e) {
          e.stopPropagation();
          dropdown.style.display = (dropdown.style.display === "block") ? "none" : "block";
        });

        const menuLinks = dropdown.querySelectorAll('a');
        menuLinks.forEach(link => {
          link.addEventListener('click', function(e) {
            const href = this.getAttribute('href') || "";
            if (!href.startsWith("#")) return;
            e.preventDefault();
            e.stopPropagation();

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            dropdown.style.display = "none";

            if (targetElement) {
              targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });

        document.addEventListener('click', function(e) {
          if (dropdown.style.display === "block" && !dropdown.contains(e.target)) {
            dropdown.style.display = "none";
          }
        });
      }
    });
}

// ================================
// PASSWORD MODAL FUNCTIONALITY
// ================================
let pendingManualHref = null;

const passwordModal = document.getElementById("passwordModal");
const passwordInput = document.getElementById("passwordInput");

function openModal(href = null) {
  pendingManualHref = href;
  if (!passwordModal) return;
  passwordModal.style.display = "block";
  if (passwordInput) {
    passwordInput.value = "";
    passwordInput.focus();
  }
}

function checkPassword() {
  if (!passwordInput) return;

  const password = passwordInput.value;
  if (password === "cheesegrits") {
    if (pendingManualHref) {
      window.open(pendingManualHref, "_blank");
    } else {
      window.location.href = "manual.html";
    }

    pendingManualHref = null;
    if (passwordModal) passwordModal.style.display = "none";
  } else {
    alert("Incorrect password. Please try again.");
  }
}

document.addEventListener("click", function (e) {
  const manualLink = e.target.closest(".manual-download");
  if (!manualLink) return;

  e.preventDefault();
  const href = manualLink.getAttribute("data-manual-href") || manualLink.getAttribute("href");
  openModal(href);
});

if (passwordInput) {
  passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") checkPassword();
  });
}

const closeBtn = document.querySelector("#passwordModal .close");
if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    if (passwordModal) passwordModal.style.display = "none";
    pendingManualHref = null;
  });
}

// ================================
// PROPERTY MAP DATA
// ================================
const MAP_IMG_BASE = '../images/map/';
const MAP_IMG_W = 2381;
const MAP_IMG_H = 2679;

const mapLocations = [
  {
    id: 1,
    name: "Main House & Pool",
    desc: "Four bedrooms (five individual beds), two bathrooms, and a pool. The primary residence of Woods Mill Bend and the flagship short-term rental.",
    coords: [1137, 1274],
    drawing: "../images/property/mainhouse.png",
    folder: "1-main-house",
    images: ["image053.webp", "image10.webp", "image16.webp", "image17.webp", "image18.webp"]
  },
  {
    id: 2,
    name: "Log Cabin",
    desc: "One bedroom, one bathroom — a cozy standalone cabin nestled in the trees, available for short-term rentals on Airbnb.",
    coords: [1671, 1198],
    drawing: "../images/property/logcabin.png",
    folder: "2-log-cabin",
    images: ["IMG_4083.webp", "image088.webp"]
  },
  {
    id: 3,
    name: "Sauna Haus",
    desc: "Recently renovated with an electric sauna room and two large tubs on the back porch for cold plunge. Shared amenity for all guests.",
    coords: [1266, 1474],
    drawing: "../images/property/artstudio.png",
    folder: "3-sauna-haus",
    images: ["image086.webp", "image090.webp"]
  },
  {
    id: 4,
    name: "Farm House",
    desc: "The oldest building on the property, built in the mid-1800s. Four bedrooms, one bathroom — used as a workspace and gathering space.",
    coords: [1321, 1697],
    drawing: "../images/property/farmhouse.png",
    folder: "4-farm-house",
    images: ["image055.webp", "image4.webp"]
  },
  {
    id: 5,
    name: "Dance Hall",
    desc: "A large, open, stand-alone room overlooking the Rocky River. Perfect for yoga (mats & blocks provided), ping pong, movie nights (projector on site), or gathering.",
    coords: [1210, 1788],
    drawing: "../images/property/dancehall.png",
    folder: "5-dance-hall",
    images: ["image047.webp", "image084.webp"]
  },
  {
    id: 6,
    name: "Old Mill",
    desc: "A historic mill structure — a remnant of the land's storied past as Dixon's Mill, offering a glimpse into the history of Woods Mill Bend.",
    coords: [1247, 2050],
    drawing: null,
    folder: "6-old-mill",
    images: []
  },
  {
    id: 7,
    name: "Secret Garden",
    desc: "A hidden garden retreat tucked into the landscape — a quiet spot for reading, reflection, or simply listening to the river.",
    coords: [993, 1732],
    drawing: null,
    folder: "7-secret-garden",
    images: ["image036.webp", "image043.webp"]
  },
  {
    id: 8,
    name: "River Access #1",
    desc: "Primary access point to the Rocky River. Perfect for swimming, kayaking, fishing, or watching the water move.",
    coords: [1017, 2297],
    drawing: null,
    folder: "8-river-access-1",
    images: ["image005.webp", "image012.webp"]
  },
  {
    id: 9,
    name: "River Access #2",
    desc: "A second river access point offering a different angle along the Rocky River banks — great for a quiet morning walk.",
    coords: [646, 711],
    drawing: null,
    folder: "9-river-access-2",
    images: ["image003.webp", "image035.webp"]
  },
  {
    id: 10,
    name: "Bridge",
    desc: "The wooden bridge connecting areas of the property, with views of the river and surrounding landscape in both directions.",
    coords: [983, 1324],
    drawing: null,
    folder: "10-bridge",
    images: []
  }
];

function getLocation(id) {
  return mapLocations.find(loc => loc.id === Number(id));
}

function fillPhotoGrid(container, loc, onOpen) {
  container.innerHTML = "";
  if (!loc.images || !loc.images.length) return;
  loc.images.forEach((filename, idx) => {
    const img = document.createElement("img");
    img.src = MAP_IMG_BASE + loc.folder + "/" + filename;
    img.alt = loc.name + " photograph " + (idx + 1);
    img.loading = "lazy";
    img.addEventListener("click", () => onOpen(loc, idx));
    container.appendChild(img);
  });
}

// ================================
// INLINE INTERACTIVE MAP
// ================================
let activeSpotId = null;

function setActiveSpot(id) {
  activeSpotId = id;
  document.querySelectorAll(".map-hotspot, .legend-item").forEach(el => {
    el.classList.toggle("is-active", Number(el.dataset.spot) === Number(id));
  });
}

function openMapDetail(id) {
  const loc = getLocation(id);
  const card = document.getElementById("mapDetailCard");
  if (!loc || !card) return;

  setActiveSpot(loc.id);
  document.getElementById("mapDetailNumber").textContent = loc.id;
  document.getElementById("mapDetailTitle").textContent = loc.name;
  document.getElementById("mapDetailDesc").textContent = loc.desc;

  const drawEl = document.getElementById("mapDetailDrawing");
  if (loc.drawing) {
    drawEl.src = loc.drawing;
    drawEl.alt = "Ink drawing of " + loc.name;
    drawEl.style.display = "block";
  } else {
    drawEl.removeAttribute("src");
    drawEl.alt = "";
    drawEl.style.display = "none";
  }

  fillPhotoGrid(document.getElementById("mapDetailPhotos"), loc, openLightbox);
  card.hidden = false;
  if (window.matchMedia("(max-width: 900px)").matches) {
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function closeMapDetail() {
  const card = document.getElementById("mapDetailCard");
  if (card) card.hidden = true;
  setActiveSpot(null);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".map-hotspot, .legend-item").forEach(el => {
    el.addEventListener("click", () => openMapDetail(el.dataset.spot));
  });

  const closeDetail = document.getElementById("mapDetailClose");
  if (closeDetail) closeDetail.addEventListener("click", closeMapDetail);

  const expandBtn = document.getElementById("expandMapBtn");
  if (expandBtn) expandBtn.addEventListener("click", openMapModal);

  const card = document.getElementById("mapDetailCard");
  if (card) card.setAttribute("tabindex", "-1");
});

// ================================
// MAP MODAL (Leaflet)
// ================================
let wmbMap = null;
let activeMarkerEl = null;
let hintDismissed = false;
const leafletMarkers = {};

function fitPropertyMap() {
  if (!wmbMap) return;
  const bounds = [[0, 0], [MAP_IMG_H, MAP_IMG_W]];
  wmbMap.invalidateSize();
  const zoom = wmbMap.getBoundsZoom(bounds, false, [36, 36]);
  wmbMap.setView([MAP_IMG_H / 2, MAP_IMG_W / 2], zoom);
}

function initMap() {
  if (wmbMap) {
    fitPropertyMap();
    return;
  }

  const bounds = [[0, 0], [MAP_IMG_H, MAP_IMG_W]];

  wmbMap = L.map('leafletMap', {
    crs: L.CRS.Simple,
    minZoom: -5, maxZoom: 2.5,
    zoomSnap: 0.25, zoomDelta: 0.5,
    attributionControl: false,
    zoomControl: true
  });
  wmbMap.zoomControl.setPosition('bottomright');

  L.imageOverlay('../images/map-color2.jpg', bounds).addTo(wmbMap);
  wmbMap.setMaxBounds([[-MAP_IMG_H * 0.15, -MAP_IMG_W * 0.15], [MAP_IMG_H * 1.15, MAP_IMG_W * 1.15]]);
  fitPropertyMap();
  setTimeout(fitPropertyMap, 120);

  mapLocations.forEach(loc => {
    const icon = L.divIcon({
      className: '',
      html: `<button type="button" class="map-marker" title="${loc.name}" aria-label="${loc.name}">${loc.id}</button>`,
      iconSize: [28, 28], iconAnchor: [14, 14]
    });
    const marker = L.marker(loc.coords, { icon, keyboard: true, title: loc.name }).addTo(wmbMap);
    marker.on('click', function () {
      showInfoPanel(loc, this);
    });
    leafletMarkers[loc.id] = marker;
  });

  wmbMap.on('click', function (e) {
    if (!e.originalEvent.target.closest('.map-marker')) closeInfoPanel();
  });

}

function showInfoPanel(loc, marker) {
  if (activeMarkerEl) activeMarkerEl.classList.remove('active');
  const el = marker && marker.getElement() ? marker.getElement().querySelector('.map-marker') : null;
  if (el) { el.classList.add('active'); activeMarkerEl = el; }

  document.getElementById('mapInfoNumber').textContent = loc.id;
  document.getElementById('mapInfoTitle').textContent = loc.name;

  const drawEl = document.getElementById('mapInfoDrawing');
  if (loc.drawing) {
    drawEl.src = loc.drawing;
    drawEl.alt = loc.name;
    drawEl.style.display = 'block';
  } else {
    drawEl.style.display = 'none';
    drawEl.src = '';
  }

  document.getElementById('mapInfoDesc').textContent = loc.desc;

  const gridEl = document.getElementById('mapPhotoGrid');
  const dividerEl = document.getElementById('mapPhotoDivider');
  gridEl.innerHTML = '';
  gridEl.className = 'map-photo-grid';

  if (loc.images && loc.images.length > 0) {
    dividerEl.style.display = 'block';
    if (loc.images.length === 1) gridEl.classList.add('single');
    loc.images.forEach((filename, idx) => {
      const img = document.createElement('img');
      img.src = MAP_IMG_BASE + loc.folder + '/' + filename;
      img.alt = loc.name + ' ' + (idx + 1);
      img.loading = 'lazy';
      img.onclick = () => openLightbox(loc, idx);
      gridEl.appendChild(img);
    });
    document.getElementById('mapNoPhotos').style.display = 'none';
  } else {
    dividerEl.style.display = 'none';
    document.getElementById('mapNoPhotos').style.display = 'none';
  }

  document.getElementById('mapInfoPanel').classList.add('active');

  if (!hintDismissed) {
    hintDismissed = true;
    const hint = document.getElementById('mapTapHint');
    if (hint) hint.classList.add('hidden');
  }
}

function closeInfoPanel() {
  const panel = document.getElementById('mapInfoPanel');
  if (panel) panel.classList.remove('active');
  if (activeMarkerEl) { activeMarkerEl.classList.remove('active'); activeMarkerEl = null; }
}

let lbLoc = null;
let lbIdx = 0;

function openLightbox(loc, idx) {
  lbLoc = loc; lbIdx = idx;
  renderLightbox();
  document.getElementById('photoLightbox').classList.add('open');
}

function renderLightbox() {
  const img = document.getElementById('photoLbImg');
  img.src = MAP_IMG_BASE + lbLoc.folder + '/' + lbLoc.images[lbIdx];
  img.alt = lbLoc.name + ' photograph ' + (lbIdx + 1);
  document.getElementById('photoLbCounter').textContent = (lbIdx + 1) + ' / ' + lbLoc.images.length;
  const show = lbLoc.images.length > 1;
  document.querySelector('.photo-lb-prev').style.display = show ? '' : 'none';
  document.querySelector('.photo-lb-next').style.display = show ? '' : 'none';
}

function lbStep(dir) {
  lbIdx = (lbIdx + dir + lbLoc.images.length) % lbLoc.images.length;
  renderLightbox();
}

function closeLightbox() {
  document.getElementById('photoLightbox').classList.remove('open');
  document.getElementById('photoLbImg').src = '';
}

function openMapModal() {
  document.getElementById('mapModal').style.display = 'flex';
  setTimeout(() => {
    initMap();
    if (wmbMap) fitPropertyMap();
  }, 160);
}

function closeMapModal() {
  const modal = document.getElementById('mapModal');
  if (modal) modal.style.display = 'none';
  closeInfoPanel();
}

// ================================
// GALLERY
// ================================
var imageModal = document.getElementById("imageModal");
var galleryImages = [];
var currentImageIndex = -1;
var galleryFilter = "all";
var galleryExpanded = false;

function visibleGalleryImages() {
  return Array.from(document.querySelectorAll(".gallery-img")).filter(img => {
    if (img.classList.contains("is-filtered-out")) return false;
    if (galleryFilter === "all" && !galleryExpanded && img.classList.contains("is-collapsed-hidden")) return false;
    return img.offsetParent !== null || img.style.display !== "none";
  }).filter(img => getComputedStyle(img).display !== "none");
}

function applyGalleryCollapse() {
  const images = Array.from(document.querySelectorAll(".gallery-img"));
  images.forEach((img, idx) => {
    const hideForCollapse = galleryFilter === "all" && !galleryExpanded && idx >= 20;
    img.classList.toggle("is-collapsed-hidden", hideForCollapse);
    if (hideForCollapse) img.style.display = "none";
    else if (!img.classList.contains("is-filtered-out")) img.style.display = "";
  });
}

function applyGalleryFilter(filter) {
  galleryFilter = filter;
  document.querySelectorAll("[data-gallery-filter]").forEach(btn => {
    const active = btn.dataset.galleryFilter === filter;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  document.querySelectorAll(".gallery-img").forEach(img => {
    const match = filter === "all" || img.dataset.category === filter;
    img.classList.toggle("is-filtered-out", !match);
    img.style.display = match ? "" : "none";
  });

  const loadMoreBtn = document.getElementById("loadMorePhotos");
  const showLessBtn = document.getElementById("showLessPhotos");
  if (filter !== "all") {
    galleryExpanded = true;
    if (loadMoreBtn) loadMoreBtn.classList.add("hidden");
    if (showLessBtn) showLessBtn.classList.add("hidden");
    document.querySelectorAll(".gallery-img").forEach(img => {
      img.classList.remove("is-collapsed-hidden");
      if (!img.classList.contains("is-filtered-out")) img.style.display = "";
    });
  } else {
    galleryExpanded = false;
    if (loadMoreBtn) loadMoreBtn.classList.remove("hidden");
    if (showLessBtn) showLessBtn.classList.add("hidden");
    applyGalleryCollapse();
  }

  galleryImages = visibleGalleryImages();
}

function openImageModal(imageElement) {
  if (!imageModal) return;
  galleryImages = visibleGalleryImages();
  imageModal.style.display = "block";
  var modalImg = document.getElementById('modalImage');
  if (!modalImg) return;
  modalImg.src = imageElement.src;
  modalImg.alt = imageElement.alt || "Selected gallery image";
  currentImageIndex = galleryImages.indexOf(imageElement);
}

function closeImageModal() {
  if (!imageModal) return;
  imageModal.style.display = "none";
}

function stepGallery(dir) {
  galleryImages = visibleGalleryImages();
  if (!galleryImages.length) return;
  if (currentImageIndex < 0) currentImageIndex = 0;
  currentImageIndex = (currentImageIndex + dir + galleryImages.length) % galleryImages.length;
  const next = galleryImages[currentImageIndex];
  const modalImg = document.getElementById('modalImage');
  modalImg.src = next.src;
  modalImg.alt = next.alt || "Selected gallery image";
}

window.onclick = function(event) {
  if (imageModal && event.target == imageModal) closeImageModal();
  if (passwordModal && event.target == passwordModal) passwordModal.style.display = "none";
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".gallery-img").forEach(img => {
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.addEventListener("click", () => openImageModal(img));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openImageModal(img);
      }
    });
  });

  document.querySelectorAll("[data-gallery-filter]").forEach(btn => {
    btn.addEventListener("click", () => applyGalleryFilter(btn.dataset.galleryFilter));
  });

  const loadMoreBtn = document.getElementById("loadMorePhotos");
  const showLessBtn = document.getElementById("showLessPhotos");
  if (loadMoreBtn && showLessBtn) {
    applyGalleryFilter("all");
    loadMoreBtn.addEventListener("click", () => {
      galleryExpanded = true;
      applyGalleryCollapse();
      loadMoreBtn.classList.add("hidden");
      showLessBtn.classList.remove("hidden");
      galleryImages = visibleGalleryImages();
    });
    showLessBtn.addEventListener("click", () => {
      galleryExpanded = false;
      applyGalleryCollapse();
      showLessBtn.classList.add("hidden");
      loadMoreBtn.classList.remove("hidden");
      document.getElementById("photos").scrollIntoView({ behavior: "smooth" });
      galleryImages = visibleGalleryImages();
    });
  }

  const galleryClose = document.getElementById("galleryModalClose");
  const galleryPrev = document.getElementById("galleryModalPrev");
  const galleryNext = document.getElementById("galleryModalNext");
  if (galleryClose) galleryClose.addEventListener("click", closeImageModal);
  if (galleryPrev) galleryPrev.addEventListener("click", () => stepGallery(-1));
  if (galleryNext) galleryNext.addEventListener("click", () => stepGallery(1));
});

// ================================
// LOCAL GUIDE FILTERS
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll("[data-guide-filter]");
  const cards = document.querySelectorAll(".guide-card");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const filter = tab.dataset.guideFilter;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      cards.forEach(card => {
        const show = filter === "all" || card.dataset.guideCat === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
});

// ================================
// KEYBOARD HANDLERS
// ================================
document.addEventListener('keydown', function (e) {
  const photoLightbox = document.getElementById('photoLightbox');
  const mapModal = document.getElementById('mapModal');

  if (photoLightbox && photoLightbox.classList.contains('open')) {
    if (e.key === 'ArrowRight') lbStep(1);
    else if (e.key === 'ArrowLeft') lbStep(-1);
    else if (e.key === 'Escape') closeLightbox();
    return;
  }

  if (imageModal && imageModal.style.display === "block") {
    if (e.key === 'ArrowLeft') stepGallery(-1);
    else if (e.key === 'ArrowRight') stepGallery(1);
    else if (e.key === 'Escape') closeImageModal();
    return;
  }

  if (mapModal && mapModal.style.display === 'flex') {
    if (e.key === 'Escape') closeMapModal();
    return;
  }

  if (e.key === 'Escape') closeMapDetail();
});

// ================================
// HERO VIDEO FALLBACK
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const heroVideo = document.querySelector("#main-index-page video");
  if (!heroVideo) return;

  heroVideo.addEventListener("error", () => {
    heroVideo.style.display = "none";
    const fallback = document.createElement("img");
    fallback.src = "../images/river.jpg";
    fallback.alt = "Woods Mill Bend";
    fallback.className = "index-page";
    heroVideo.parentNode.insertBefore(fallback, heroVideo);
  });
});

// ================================
// STICKY HEADER BAR
// ================================
document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("stickyHeaderTrigger");
  if (!trigger) return;

  const triggerTop = trigger.offsetTop;

  const updateStickyHeader = () => {
    document.body.classList.toggle("has-sticky-header", window.scrollY >= triggerTop);
  };

  updateStickyHeader();
  window.addEventListener("scroll", updateStickyHeader, { passive: true });
  window.addEventListener("resize", () => {
    updateStickyHeader();
  });
});
