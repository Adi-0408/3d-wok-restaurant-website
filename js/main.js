/* ==========================================================================
   The Wok — Chinese Kitchen by the Sea
   Interactive Motion Engine (Pure Vanilla JS)
   ========================================================================== */

(function () {
  "use strict";

  const D = window.WOK_DATA;
  if (!D) return;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  /* ------------------------------------------------------------------------
     0. PRELOADER, MARQUEE TICKERS & LIVE OPEN STATUS
     ------------------------------------------------------------------------ */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    const hero = document.getElementById("hero");
    const sparksWrap = document.getElementById("preloader-sparks");
    const tableEl = document.getElementById("hero-rotating-table");
    if (!preloader) {
      if (hero) hero.classList.remove("is-intro");
      return;
    }

    if (sparksWrap) {
      sparksWrap.innerHTML = Array.from({ length: 10 }, (_, idx) => {
        const left = 14 + (idx * 8) % 72;
        const sx = (idx % 2 === 0 ? 1 : -1) * (5 + (idx * 4) % 12);
        const delay = (idx * 0.14).toFixed(2);
        return `<span class="preloader-spark" style="left:${left}%;--sx:${sx}px;animation-delay:${delay}s"></span>`;
      }).join("");
    }

    // Gentle intro rotation while centered before settling into split showcase
    if (tableEl) {
      tableEl.style.transition = "none";
      tableEl.style.transform = "rotate(32deg)";
      tableEl.querySelectorAll(".table-dish-slot").forEach((s) => {
        s.style.transition = "none";
        s.style.transform = "rotate(-32deg)";
      });
      void tableEl.offsetWidth;
      tableEl.style.transition = "";
      tableEl.querySelectorAll(".table-dish-slot").forEach((s) => { s.style.transition = ""; });
    }

    // Stage 2: Draw pan + ignite flame + lockup (~380ms)
    setTimeout(() => {
      preloader.classList.add("is-brand");
    }, 380);

    // Stage 3: Circular iris wipe toward top-left navbar logo + spin centered platter (~2250ms)
    setTimeout(() => {
      preloader.classList.add("is-wiping");
      if (tableEl) {
        requestAnimationFrame(() => {
          tableEl.style.transform = `rotate(${heroState.angle}deg)`;
          tableEl.querySelectorAll(".table-dish-slot").forEach((s) => {
            s.style.transform = `rotate(${-heroState.angle}deg)`;
          });
        });
      }
    }, 2250);

    // Stage 4: Complete iris & slide centered platter into split Hero (~3150ms)
    setTimeout(() => {
      preloader.classList.add("is-done");
      if (hero) hero.classList.remove("is-intro");
    }, 3150);
  }

  function initTickers() {
    const html = D.tickerItems
      .map((t) => `<span>${t}<span class="ticker-star">✦</span></span>`)
      .join("");
    const doubled = html + html + html;
    document.querySelectorAll(".ticker-track").forEach((el) => {
      el.innerHTML = doubled;
    });
  }

  function initOpenStatus() {
    const pill = document.getElementById("open-status-pill");
    const textEl = document.getElementById("open-status-text");
    if (!pill || !textEl) return;

    const now = new Date();
    const day = now.getDay();
    const hours = D.openingHours[day];
    if (!hours || hours.closed) {
      pill.classList.add("is-closed");
      textEl.textContent = "CLOSED TODAY · OPENS TUE 12:00";
      return;
    }

    const [oh, om] = hours.open.split(":").map(Number);
    const [ch, cm] = hours.close.split(":").map(Number);
    const mins = now.getHours() * 60 + now.getMinutes();
    const isOpen = mins >= oh * 60 + om && mins < ch * 60 + cm;

    if (isOpen) {
      pill.classList.remove("is-closed");
      textEl.textContent = `OPEN NOW · UNTIL ${hours.close}`;
    } else {
      pill.classList.add("is-closed");
      textEl.textContent = `OPENS AT ${hours.open} · UNTIL ${hours.close}`;
    }
  }

  /* ------------------------------------------------------------------------
     1. NAVBAR SCROLL-SPY & PROGRESS BAR
     ------------------------------------------------------------------------ */
  function initNavbar() {
    const bar = document.getElementById("nav-progress-bar");
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = links
      .map((l) => document.getElementById(l.dataset.section))
      .filter(Boolean);

    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let sectionTops = [];

    function measure() {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      sectionTops = sections.map((s) => ({
        id: s.id,
        top: s.getBoundingClientRect().top + window.scrollY - 180
      }));
    }

    function update() {
      const y = window.scrollY;
      if (bar) bar.style.width = `${clamp((y / maxScroll) * 100, 0, 100)}%`;

      let activeId = sectionTops[0]?.id || "hero";
      for (const s of sectionTops) {
        if (y >= s.top) activeId = s.id;
      }
      links.forEach((l) => l.classList.toggle("is-active", l.dataset.section === activeId));
    }

    measure();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", () => { measure(); update(); }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     2. HERO: ROTATING TABLE + PROGRESSIVE IMAGE SWAP + INGREDIENT BURST
     ------------------------------------------------------------------------ */
  const heroState = {
    index: 0, // Start on Truffle Xiao Long Bao (01 / 08) like the reel
    angle: 0,
    isDragging: false,
    exploded: false
  };

  function initHeroTable() {
    const heroEl = document.getElementById("hero");
    const dishes = D.signatureDishes;
    const count = dishes.length;
    const stepDeg = 360 / count;
    const tableEl = document.getElementById("hero-rotating-table");
    const viewportEl = document.getElementById("hero-table-viewport");
    const dishesContainer = document.getElementById("hero-table-dishes");
    const dashesContainer = document.getElementById("hero-dashes");
    const calloutLayer = document.getElementById("hero-callout-layer");
    const calloutSvg = document.getElementById("hero-callout-svg");
    const calloutPins = document.getElementById("hero-callout-pins");
    const viewBtn = document.getElementById("hero-view-dish");
    if (!tableEl || !dishesContainer) return;

    const slots = [];
    const dashes = [];

    dishes.forEach((dish, i) => {
      // Position on ring: index 0 at 180deg (left/front-facing toward text)
      const baseAngle = 180 + i * stepDeg;
      const rad = (baseAngle * Math.PI) / 180;
      const radiusPct = 34;
      const x = 50 + radiusPct * Math.cos(rad);
      const y = 50 + radiusPct * Math.sin(rad);

      const slot = document.createElement("div");
      slot.className = "table-dish-slot";
      slot.style.left = `${x}%`;
      slot.style.top = `${y}%`;

      const img = document.createElement("img");
      img.src = dish.imgSm;
      img.alt = dish.name;
      slot.appendChild(img);

      // Progressive decode swap: small first, large after decoded
      const hiRes = new Image();
      hiRes.src = dish.imgLg;
      hiRes.decode().then(() => { img.src = dish.imgLg; }).catch(() => {});

      slot.addEventListener("click", () => {
        if (heroState.wasDragged) return;
        if (heroState.index === i) toggleExploded();
        else goTo(i);
      });

      dishesContainer.appendChild(slot);
      slots.push(slot);

      const dash = document.createElement("button");
      dash.type = "button";
      dash.className = "hero-dash";
      dash.setAttribute("aria-label", `Show ${dish.name}`);
      dash.addEventListener("click", () => goTo(i));
      dashesContainer.appendChild(dash);
      dashes.push(dash);
    });

    function applyRotation(deg) {
      tableEl.style.transform = `rotate(${deg}deg)`;
      slots.forEach((s) => {
        s.style.transform = `rotate(${-deg}deg)`;
      });
    }

    const LEFT_ARC_SLOTS = [
      { x: 166, y: 62 },
      { x: 84,  y: 172 },
      { x: 84,  y: 306 },
      { x: 166, y: 416 }
    ];

    function renderCallouts(dish) {
      if (!calloutLayer || !calloutPins || !calloutSvg) return;
      const items = (dish.callouts || []).slice(0, LEFT_ARC_SLOTS.length);
      // #hero-callout-layer is 560x480 centered directly on the active dish in the ring (280, 240)
      const cx = 280;
      const cy = 240;
      calloutSvg.innerHTML = items.map((c, idx) => {
        const pos = LEFT_ARC_SLOTS[idx];
        return `
          <line class="hero-callout-line" x1="${cx}" y1="${cy}" x2="${pos.x}" y2="${pos.y}" />
          <circle class="hero-callout-dot" cx="${pos.x}" cy="${pos.y}" r="4.5" />
        `;
      }).join("");
      calloutPins.innerHTML = items.map((c, idx) => {
        const pos = LEFT_ARC_SLOTS[idx];
        const txPct = ((pos.x / 560) * 100).toFixed(2);
        const tyPct = ((pos.y / 480) * 100).toFixed(2);
        const ox = cx - pos.x;
        const oy = cy - pos.y;
        return `
          <div class="hero-callout-pin" style="--tx:${txPct}%;--ty:${tyPct}%;--ox:${ox}px;--oy:${oy}px;transition-delay:${idx * 65}ms">
            <img src="assets/images/props/prop-${String(c.prop).padStart(2, "0")}.webp" alt="${c.label}" />
            <span class="hero-callout-label">${c.label}</span>
          </div>
        `;
      }).join("");
    }

    function setExploded(flag) {
      heroState.exploded = flag;
      if (heroEl) heroEl.classList.toggle("is-exploded", flag);
      if (viewBtn) viewBtn.textContent = flag ? "BACK TO TABLE ←" : "VIEW THE DISH →";
    }

    function toggleExploded() {
      setExploded(!heroState.exploded);
    }

    function updateInfo(i, animateWipe = false) {
      const dish = dishes[i];
      const wipeWrap = document.getElementById("hero-wipe-wrap");
      if (animateWipe && wipeWrap) {
        wipeWrap.classList.remove("is-wiping");
        void wipeWrap.offsetWidth;
        wipeWrap.classList.add("is-wiping");
      }
      document.getElementById("hero-counter").textContent = `${String(i + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      document.getElementById("hero-category").textContent = dish.category;

      const words = dish.name.split(" ");
      const whitePart = words.slice(0, dish.splitAt).join(" ");
      const yellowPart = words.slice(dish.splitAt).join(" ");
      document.getElementById("hero-dish-title").innerHTML =
        `<span class="title-white">${whitePart}</span><span class="title-yellow">${yellowPart}</span>`;

      document.getElementById("hero-dish-desc").textContent = dish.description;
      const flavourEl = document.getElementById("hero-flavour");
      if (flavourEl) flavourEl.textContent = dish.flavour || "";
      const tagsEl = document.getElementById("hero-tags");
      if (tagsEl) {
        tagsEl.innerHTML = (dish.tags || []).map((t) => `<span class="hero-tag-pill">${t}</span>`).join("");
      }

      document.getElementById("hero-price").textContent = `${D.brand.currency}${dish.price}`;

      if (heroEl) {
        if (dish.heroBg) heroEl.style.background = dish.heroBg;
        if (dish.halo) heroEl.style.setProperty("--hero-halo", dish.halo);
      }
      renderCallouts(dish);

      const dietEl = document.getElementById("hero-diet-mark");
      dietEl.classList.toggle("is-veg", dish.veg);
      dietEl.title = dish.veg ? "Vegetarian" : "Non-vegetarian";

      slots.forEach((s, idx) => s.classList.toggle("is-active", idx === i));
      dashes.forEach((d, idx) => d.classList.toggle("is-active", idx === i));
    }

    let hasBootedHero = false;
    let explodeTimer = null;
    function goTo(targetIdx, opts = {}) {
      if (explodeTimer) {
        clearTimeout(explodeTimer);
        explodeTimer = null;
      }
      setExploded(false);
      const wrapped = ((targetIdx % count) + count) % count;

      // Rotate along the shortest angular arc instead of rewinding 315deg
      const targetMod = (((-wrapped * stepDeg) % 360) + 360) % 360;
      const curMod = ((heroState.angle % 360) + 360) % 360;
      let diff = targetMod - curMod;
      if (diff > 180) diff -= 360;
      if (diff < -180) diff += 360;

      heroState.index = wrapped;
      heroState.angle = hasBootedHero ? heroState.angle + diff : -wrapped * stepDeg;
      tableEl.classList.remove("is-dragging");
      applyRotation(heroState.angle);
      updateInfo(wrapped, hasBootedHero);
      hasBootedHero = true;

      if (opts.autoExplode) {
        explodeTimer = setTimeout(() => {
          setExploded(true);
        }, 380);
      }
    }

    document.getElementById("hero-prev").addEventListener("click", () => goTo(heroState.index - 1));
    document.getElementById("hero-next").addEventListener("click", () => goTo(heroState.index + 1));
    if (viewBtn) viewBtn.addEventListener("click", () => toggleExploded());

    // Pointer drag rotation + snap on release (capture only after dragging > 6px so dish clicks fire reliably)
    let pointerDown = false;
    let startX = 0;
    let startY = 0;
    let startPointerAngle = 0;
    let startTableAngle = 0;

    function getPointerAngle(e) {
      const rect = viewportEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
    }

    viewportEl.addEventListener("pointerdown", (e) => {
      pointerDown = true;
      heroState.isDragging = false;
      heroState.wasDragged = false;
      startX = e.clientX;
      startY = e.clientY;
      startPointerAngle = getPointerAngle(e);
      startTableAngle = heroState.angle;
    });

    viewportEl.addEventListener("pointermove", (e) => {
      if (!pointerDown) return;
      if (!heroState.isDragging) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) < 6) return;
        heroState.isDragging = true;
        heroState.wasDragged = true;
        tableEl.classList.add("is-dragging");
        try { viewportEl.setPointerCapture(e.pointerId); } catch (_) {}
      }
      const cur = getPointerAngle(e);
      let delta = cur - startPointerAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      heroState.angle = startTableAngle + delta;
      applyRotation(heroState.angle);
    });

    function endDrag(e) {
      if (!pointerDown) return;
      pointerDown = false;
      if (!heroState.isDragging) return;
      heroState.isDragging = false;
      try { if (viewportEl.hasPointerCapture(e.pointerId)) viewportEl.releasePointerCapture(e.pointerId); } catch (_) {}
      tableEl.classList.remove("is-dragging");
      const nearest = Math.round(-heroState.angle / stepDeg);
      goTo(nearest);
      setTimeout(() => { heroState.wasDragged = false; }, 80);
    }

    viewportEl.addEventListener("pointerup", endDrag);
    viewportEl.addEventListener("pointercancel", endDrag);

    goTo(heroState.index);
  }

  /* ------------------------------------------------------------------------
     3D VENUE MODAL
     ------------------------------------------------------------------------ */
  function initModals() {
    // 3D Venue Modal
    const venueModal = document.getElementById("venue-3d-modal");
    const floor = document.getElementById("venue-3d-floor");
    const openTriggers = ["open-3d-btn", "booking-open-3d"];

    openTriggers.forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", () => { venueModal.hidden = false; });
    });
    document.getElementById("venue-modal-close").addEventListener("click", () => { venueModal.hidden = true; });
    venueModal.addEventListener("click", (e) => { if (e.target === venueModal) venueModal.hidden = true; });

    document.querySelectorAll(".venue-zone-3d").forEach((z) => {
      z.addEventListener("click", () => {
        setBookingZone(z.dataset.zone);
      });
    });

    document.getElementById("venue-confirm-btn").addEventListener("click", () => {
      venueModal.hidden = true;
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });

    // Drag to tilt 3D floor
    const vp = document.getElementById("venue-3d-viewport");
    let rx = 28, rz = -4, dragging = false, sx = 0, sy = 0;
    vp.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".venue-zone-3d")) return;
      dragging = true;
      sx = e.clientX;
      sy = e.clientY;
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      rz = clamp(rz + (e.clientX - sx) * 0.15, -35, 35);
      rx = clamp(rx - (e.clientY - sy) * 0.15, 8, 52);
      sx = e.clientX;
      sy = e.clientY;
      floor.style.transform = `rotateX(${rx}deg) rotateZ(${rz}deg)`;
    });
    window.addEventListener("pointerup", () => { dragging = false; });
  }

  /* ------------------------------------------------------------------------
     3. SET YOUR OWN TABLE
     ------------------------------------------------------------------------ */
  const tableOrder = { xlb: 3, wontons: 1, kungpao: 2, dandan: 1, mango: 2 };
  const TABLE_SPOTS = [
    { x: 50, y: 24 },
    { x: 24, y: 44 },
    { x: 76, y: 44 },
    { x: 34, y: 74 },
    { x: 66, y: 74 },
    { x: 50, y: 50 },
    { x: 18, y: 66 },
    { x: 82, y: 66 }
  ];
  let activeTableTab = "to-start";

  function addDishToTable(dishId, sourceImgEl) {
    const srcRect = sourceImgEl ? sourceImgEl.getBoundingClientRect() : null;
    const wasPresent = (tableOrder[dishId] || 0) > 0;
    tableOrder[dishId] = (tableOrder[dishId] || 0) + 1;
    renderSetTable(dishId);

    const targetPlate = document.querySelector(`#custom-table-slots .dropped-dish[data-id="${dishId}"]`);
    const targetImg = targetPlate ? targetPlate.querySelector("img") : null;
    if (!targetPlate || !targetImg) return;

    if (!srcRect || !srcRect.width) {
      triggerPlateLand(targetPlate);
      return;
    }

    const dstRect = targetImg.getBoundingClientRect();
    if (!dstRect.width) {
      triggerPlateLand(targetPlate);
      return;
    }

    if (!wasPresent) targetImg.style.opacity = "0";

    const flyer = document.createElement("img");
    flyer.className = "flying-table-plate";
    flyer.src = targetImg.src;
    flyer.alt = "";
    flyer.style.left = `${srcRect.left}px`;
    flyer.style.top = `${srcRect.top}px`;
    flyer.style.width = `${srcRect.width}px`;
    flyer.style.height = `${srcRect.height}px`;
    document.body.appendChild(flyer);

    const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
    const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);
    const endScale = dstRect.width / srcRect.width;
    const peakScale = Math.max(1.55, endScale * 1.15);

    const anim = flyer.animate(
      [
        { offset: 0, transform: "translate(0px, 0px) scale(1) rotate(0deg)" },
        { offset: 0.44, transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 92}px) scale(${peakScale}) rotate(-10deg)` },
        { offset: 0.80, transform: `translate(${dx}px, ${dy}px) scale(${endScale * 1.16}) rotate(4deg)` },
        { offset: 0.91, transform: `translate(${dx}px, ${dy - 16}px) scale(${endScale * 0.94}) rotate(-2deg)` },
        { offset: 1, transform: `translate(${dx}px, ${dy}px) scale(${endScale}) rotate(0deg)` }
      ],
      { duration: 640, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );

    anim.onfinish = () => {
      flyer.remove();
      targetImg.style.opacity = "";
      triggerPlateLand(targetPlate);
    };
  }

  function triggerPlateLand(plateEl) {
    plateEl.classList.remove("is-landing");
    void plateEl.offsetWidth;
    plateEl.classList.add("is-landing");
    const badge = plateEl.querySelector(".dropped-qty-badge");
    if (badge) {
      badge.classList.remove("is-pop");
      void badge.offsetWidth;
      badge.classList.add("is-pop");
    }
  }

  function findOptionThumb(dishId) {
    return (
      document.querySelector(`#table-dish-list .table-dish-row[data-id="${dishId}"] .dish-thumb-wrap img`) ||
      document.querySelector(`#table-quick-dock .dock-item[data-id="${dishId}"] img`)
    );
  }

  function launchReversePlate(imgSrc, srcRect, dstRect, delayMs = 0) {
    if (!imgSrc || !srcRect || !dstRect || !srcRect.width || !dstRect.width) return;

    const flyer = document.createElement("img");
    flyer.className = "flying-table-plate";
    flyer.src = imgSrc;
    flyer.alt = "";
    flyer.style.left = `${srcRect.left}px`;
    flyer.style.top = `${srcRect.top}px`;
    flyer.style.width = `${srcRect.width}px`;
    flyer.style.height = `${srcRect.height}px`;
    document.body.appendChild(flyer);

    const dx = dstRect.left + dstRect.width / 2 - (srcRect.left + srcRect.width / 2);
    const dy = dstRect.top + dstRect.height / 2 - (srcRect.top + srcRect.height / 2);
    const endScale = dstRect.width / srcRect.width;

    const anim = flyer.animate(
      [
        { offset: 0, transform: "translate(0px, 0px) scale(1) rotate(0deg)", opacity: 1 },
        { offset: 0.14, transform: "translate(0px, -16px) scale(1.1) rotate(4deg)", opacity: 1 },
        { offset: 0.54, transform: `translate(${dx * 0.52}px, ${dy * 0.52 - 92}px) scale(${Math.max(1.05, endScale * 1.35)}) rotate(-10deg)`, opacity: 1 },
        { offset: 0.88, transform: `translate(${dx}px, ${dy}px) scale(${endScale * 1.12}) rotate(3deg)`, opacity: 0.95 },
        { offset: 1, transform: `translate(${dx}px, ${dy}px) scale(${endScale * 0.82}) rotate(0deg)`, opacity: 0 }
      ],
      { duration: 600, delay: delayMs, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );

    anim.onfinish = () => {
      flyer.remove();
    };
  }

  function removeDishFromTable(dishId, targetThumbEl = null) {
    if (!tableOrder[dishId]) return;

    const curPlate = document.querySelector(`#custom-table-slots .dropped-dish[data-id="${dishId}"]`);
    const curPlateImg = curPlate ? curPlate.querySelector("img") : null;
    const srcRect = curPlateImg ? curPlateImg.getBoundingClientRect() : null;
    const imgSrc = curPlateImg ? curPlateImg.src : null;

    const dstEl = targetThumbEl || findOptionThumb(dishId);
    const dstRect = dstEl ? dstEl.getBoundingClientRect() : null;

    tableOrder[dishId] -= 1;
    if (tableOrder[dishId] <= 0) delete tableOrder[dishId];
    renderSetTable(dishId);

    const remainingPlate = document.querySelector(`#custom-table-slots .dropped-dish[data-id="${dishId}"]`);
    if (remainingPlate) triggerPlateLand(remainingPlate);

    launchReversePlate(imgSrc, srcRect, dstRect);
  }

  function renderSetTable(changedDishId = null) {
    const tabsEl = document.getElementById("table-tabs");
    const listEl = document.getElementById("table-dish-list");
    const slotsEl = document.getElementById("custom-table-slots");
    const emptyEl = document.getElementById("custom-table-empty");
    const ticketBody = document.getElementById("ticket-body");
    const ticketCount = document.getElementById("ticket-count");
    const ticketTotal = document.getElementById("ticket-total");
    if (!tabsEl || !listEl) return;

    // Tabs
    tabsEl.innerHTML = "";
    D.tableCategories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `table-tab ${cat.id === activeTableTab ? "is-active" : ""}`;
      btn.textContent = cat.label;
      btn.addEventListener("click", () => {
        activeTableTab = cat.id;
        renderSetTable();
      });
      tabsEl.appendChild(btn);
    });

    // Dish List
    const filtered = D.menuDishes.filter((d) => d.tab === activeTableTab);
    listEl.innerHTML = "";
    filtered.forEach((dish) => {
      const qty = tableOrder[dish.id] || 0;
      const row = document.createElement("div");
      row.className = "table-dish-row";
      row.dataset.id = dish.id;
      row.innerHTML = `
        <div class="dish-thumb-wrap" title="Add ${dish.name} to table">
          <img src="${dish.img}" alt="${dish.name}" loading="lazy" />
          ${qty > 0 ? `<span class="thumb-qty-pill">${qty}</span>` : ""}
        </div>
        <div>
          <h4 class="dish-row-title">${dish.name}<span class="dish-row-dot ${dish.veg ? "is-veg" : ""}"></span></h4>
          <p class="dish-row-desc">${dish.desc}</p>
        </div>
        <div class="dish-row-price">${D.brand.currency}${dish.price}</div>
        <div class="dish-row-controls">
          <button type="button" class="dish-minus-btn" aria-label="Remove ${dish.name}" ${qty === 0 ? "disabled" : ""}>−</button>
          <button type="button" class="dish-add-btn" aria-label="Add ${dish.name}">+</button>
        </div>
      `;
      const thumbImg = row.querySelector(".dish-thumb-wrap img");
      row.querySelector(".dish-minus-btn").addEventListener("click", () => removeDishFromTable(dish.id, thumbImg));
      row.querySelector(".dish-add-btn").addEventListener("click", () => addDishToTable(dish.id, thumbImg));
      row.querySelector(".dish-thumb-wrap").addEventListener("click", () => addDishToTable(dish.id, thumbImg));
      listEl.appendChild(row);
    });

    // Table Plates + Ticket (reconcile plates in-place so existing bowls stay stable)
    const entries = Object.entries(tableOrder)
      .map(([id, qty]) => ({ dish: D.menuDishes.find((m) => m.id === id), qty }))
      .filter((e) => e.dish && e.qty > 0);

    const activeIds = new Set(entries.map((e) => e.dish.id));
    Array.from(slotsEl.querySelectorAll(".dropped-dish")).forEach((el) => {
      if (!activeIds.has(el.dataset.id)) el.remove();
    });

    emptyEl.hidden = entries.length > 0;

    let totalItems = 0;
    let totalPrice = 0;
    ticketBody.innerHTML = "";

    if (entries.length === 0) {
      ticketBody.innerHTML = `<p class="ticket-empty-msg">Your table is empty. Add dishes to build a pre-order.</p>`;
    }

    entries.forEach(({ dish, qty }, idx) => {
      totalItems += qty;
      totalPrice += dish.price * qty;

      const spot = TABLE_SPOTS[idx % TABLE_SPOTS.length];
      let plate = slotsEl.querySelector(`.dropped-dish[data-id="${dish.id}"]`);
      if (!plate) {
        plate = document.createElement("div");
        plate.className = "dropped-dish";
        plate.dataset.id = dish.id;
        plate.innerHTML = `<img src="${dish.img}" alt="${dish.name}" />`;
        slotsEl.appendChild(plate);
      }
      plate.style.left = `${spot.x}%`;
      plate.style.top = `${spot.y}%`;

      let badge = plate.querySelector(".dropped-qty-badge");
      if (qty > 1) {
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "dropped-qty-badge";
          plate.appendChild(badge);
        }
        badge.textContent = `× ${qty}`;
        if (changedDishId === dish.id) {
          badge.classList.remove("is-pop");
          void badge.offsetWidth;
          badge.classList.add("is-pop");
        }
      } else if (badge) {
        badge.remove();
      }

      const line = document.createElement("div");
      line.className = "ticket-line";
      line.innerHTML = `
        <span class="ticket-line-name">${qty > 1 ? `<strong>${qty}×</strong>` : ""}${dish.name}</span>
        <span class="ticket-line-price">${D.brand.currency}${(dish.price * qty).toLocaleString("en-IN")}</span>
        <button type="button" class="ticket-minus-btn" aria-label="Remove one ${dish.name}">−</button>
      `;
      line.querySelector(".ticket-minus-btn").addEventListener("click", () => removeDishFromTable(dish.id));
      ticketBody.appendChild(line);
    });

    ticketCount.textContent = `— ${totalItems} ${totalItems === 1 ? "ITEM" : "ITEMS"}`;
    ticketTotal.textContent = `${D.brand.currency}${totalPrice.toLocaleString("en-IN")}`;
    syncPreorderBanner(entries, totalPrice);
  }

  function syncPreorderBanner(entries, totalPrice) {
    const el = document.getElementById("booking-preorder-line");
    if (!el) return;
    if (!entries.length) {
      el.hidden = true;
      return;
    }
    const summary = entries.slice(0, 3).map((e) => `${e.qty}× ${e.dish.name}`).join(", ");
    const extra = entries.length > 3 ? ` +${entries.length - 3} more` : "";
    el.hidden = false;
    el.textContent = `Pre-order · ${D.brand.currency}${totalPrice.toLocaleString("en-IN")} · ${summary}${extra}`;
  }

  function initSetTable() {
    const dock = document.getElementById("table-quick-dock");
    if (dock) {
      dock.innerHTML = "";
      D.menuDishes.forEach((dish) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "dock-item";
        btn.dataset.id = dish.id;
        btn.innerHTML = `
          <img src="${dish.img}" alt="${dish.name}" loading="lazy" />
          <span class="dock-item-name">${dish.name}</span>
          <span class="dock-item-plus">+</span>
        `;
        const dockImg = btn.querySelector("img");
        btn.addEventListener("click", () => addDishToTable(dish.id, dockImg));
        dock.appendChild(btn);
      });
    }

    document.getElementById("ticket-clear").addEventListener("click", () => {
      const plates = Array.from(document.querySelectorAll("#custom-table-slots .dropped-dish"));
      const flights = plates.map((p) => {
        const id = p.dataset.id;
        const img = p.querySelector("img");
        const dst = findOptionThumb(id);
        return {
          src: img ? img.src : null,
          srcRect: img ? img.getBoundingClientRect() : null,
          dstRect: dst ? dst.getBoundingClientRect() : null
        };
      });
      Object.keys(tableOrder).forEach((k) => delete tableOrder[k]);
      renderSetTable();
      flights.forEach((f, idx) => launchReversePlate(f.src, f.srcRect, f.dstRect, idx * 45));
    });
    document.getElementById("order-with-booking-btn").addEventListener("click", () => {
      document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    });
    renderSetTable();
  }

  /* ------------------------------------------------------------------------
     4. KITCHEN EMBER CANVAS (PRE-BLURRED SPRITE) & COMBO CARDS
     ------------------------------------------------------------------------ */
  function initKitchen() {
    const grid = document.getElementById("combos-grid");
    if (grid) {
      grid.innerHTML = D.combos.map((c) => `
        <article class="combo-card">
          <div class="combo-media" style="background:${c.tone}">
            <img src="${c.img}" alt="${c.title}" loading="lazy" />
            <span class="combo-tag">${c.tag}</span>
            <span class="combo-badge">${c.badge}</span>
            <span class="combo-rating">${c.rating} ★ | ${c.reviews}</span>
          </div>
          <div class="combo-body">
            <h3 class="combo-title">${c.title}</h3>
            <p class="combo-sub">${c.subtitle}</p>
            <div class="combo-price-row">
              <div>
                <span class="combo-old">${D.brand.currency}${c.oldPrice.toLocaleString("en-IN")}</span>
                <span class="combo-price">${D.brand.currency}${c.price.toLocaleString("en-IN")}</span>
              </div>
              <span class="combo-save">Save ${D.brand.currency}${c.save.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </article>
      `).join("");
    }

    const canvas = document.getElementById("kitchen-embers-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Pre-blurred glow sprite (no per-particle shadowBlur)
    const sprite = document.createElement("canvas");
    sprite.width = 32;
    sprite.height = 32;
    const sctx = sprite.getContext("2d");
    const grad = sctx.createRadialGradient(16, 16, 1, 16, 16, 15);
    grad.addColorStop(0, "rgba(255, 235, 160, 1)");
    grad.addColorStop(0.4, "rgba(255, 120, 30, 0.7)");
    grad.addColorStop(1, "rgba(255, 60, 0, 0)");
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 32, 32);

    const embers = Array.from({ length: 28 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: 0.0018 + Math.random() * 0.003,
      vx: (Math.random() - 0.5) * 0.001,
      size: 6 + Math.random() * 14,
      alpha: 0.4 + Math.random() * 0.6
    }));

    let visible = false;
    let emberRaf = 0;

    function tick() {
      if (!visible || !canvas.width) { emberRaf = 0; return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const e of embers) {
        e.y -= e.vy;
        e.x += e.vx + Math.sin(e.y * 12) * 0.0005;
        if (e.y < -0.05) { e.y = 1.05; e.x = Math.random(); }
        ctx.globalAlpha = e.alpha;
        ctx.drawImage(sprite, e.x * canvas.width, e.y * canvas.height, e.size, e.size);
      }
      emberRaf = requestAnimationFrame(tick);
    }

    function startEmbers() {
      if (!emberRaf && visible && canvas.width) emberRaf = requestAnimationFrame(tick);
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      startEmbers();
    }, { threshold: 0.05 });
    io.observe(canvas);

    function resizeCanvas() {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      startEmbers();
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
  }

  /* ------------------------------------------------------------------------
     5. DINING AT THE WOK (EXPANDING STRIPS + MOBILE TAP LOCK)
     ------------------------------------------------------------------------ */
  function initDiningStrips() {
    const wrap = document.getElementById("dining-strips");
    if (!wrap) return;

    let openIdx = 1; // Dim Sum open initially like screenshot 4
    let tapLockScrollY = null;
    const strips = [];

    D.diningStrips.forEach((s, idx) => {
      const el = document.createElement("div");
      el.className = `dining-strip ${idx === openIdx ? "is-open" : ""}`;
      el.style.background = s.bg;
      el.innerHTML = `
        <img src="${s.img}" alt="${s.title}" loading="lazy" />
        <span class="strip-vert-label">${s.label}</span>
        <div class="strip-open-info">
          <span class="strip-open-sub">${s.sub}</span>
          <h3 class="strip-open-title">${s.title}</h3>
        </div>
      `;

      el.addEventListener("mouseenter", () => {
        if (window.innerWidth > 768) setOpen(idx);
      });

      el.addEventListener("click", () => {
        setOpen(idx);
        tapLockScrollY = window.scrollY;
      });

      wrap.appendChild(el);
      strips.push(el);
    });

    function setOpen(idx) {
      openIdx = idx;
      strips.forEach((el, i) => el.classList.toggle("is-open", i === idx));
    }

    // Mobile scroll-driven opening with tap-lock cooldown (~1/3 viewport)
    window.addEventListener("scroll", () => {
      if (window.innerWidth > 768) return;
      if (tapLockScrollY !== null && Math.abs(window.scrollY - tapLockScrollY) < window.innerHeight * 0.33) {
        return;
      }
      tapLockScrollY = null;
      const targetY = window.innerHeight * 0.55;
      strips.forEach((el, idx) => {
        const r = el.getBoundingClientRect();
        if (r.top <= targetY && r.bottom >= targetY && openIdx !== idx) {
          setOpen(idx);
        }
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. COCKTAIL REEL + JELLY RIBBON + TYPING HEADLINE
     ------------------------------------------------------------------------ */
  function initCocktails() {
    const track = document.getElementById("cocktail-track");
    const outer = document.getElementById("cocktail-reel-outer");
    const fill = document.getElementById("cocktail-progress-fill");
    const counter = document.getElementById("cocktail-progress-counter");
    if (!track || !outer) return;

    const cards = D.cocktails.map((c, idx) => {
      const card = document.createElement("article");
      card.className = "cocktail-card";
      const baseTilt = idx % 2 === 0 ? -2.4 : 2.1;
      card.dataset.baseTilt = baseTilt;
      card.style.transform = `rotate(${baseTilt}deg)`;
      card.innerHTML = `
        <span class="cocktail-num">${c.num}</span>
        <div class="cocktail-card-inner" style="background:${c.palette}">
          <div class="cocktail-card-glow" style="background:${c.accent}"></div>
          <img src="${c.img}" alt="${c.name}" class="cocktail-card-bg" loading="lazy" />
          <h3 class="cocktail-card-name">${c.name}</h3>
          <p class="cocktail-card-note">${c.note}</p>
        </div>
      `;
      track.appendChild(card);
      return card;
    });

    // Typing / deleting headline loop (gated by viewport visibility)
    const words = ["WILDLY", "SERIOUSLY", "DELICIOUSLY"];
    const typingEl = document.getElementById("cocktail-typing");
    let wIdx = 0, cIdx = words[0].length, deleting = true, pauseTicks = 8;
    let reelSectionVisible = false;
    new IntersectionObserver((entries) => {
      reelSectionVisible = entries[0].isIntersecting;
    }, { rootMargin: "160px 0px" }).observe(outer);

    setInterval(() => {
      if (!typingEl || !reelSectionVisible) return;
      if (pauseTicks > 0) { pauseTicks--; return; }
      const word = words[wIdx];
      if (deleting) {
        cIdx--;
        typingEl.textContent = word.slice(0, cIdx) || "\u00A0";
        if (cIdx <= 0) { deleting = false; wIdx = (wIdx + 1) % words.length; }
      } else {
        cIdx++;
        typingEl.textContent = words[wIdx].slice(0, cIdx);
        if (cIdx >= words[wIdx].length) { deleting = true; pauseTicks = 10; }
      }
    }, 95);

    // Cached layout metrics for demand-driven horizontal scroll
    let reelTop = 0, reelSpan = 1, maxX = 0, curX = 0, lastP = -1, reelRaf = 0;

    function loop() {
      const rawP = clamp((window.scrollY - reelTop) / reelSpan, 0, 1);
      const targetX = -rawP * maxX;
      const diff = targetX - curX;
      const settled = Math.abs(diff) < 0.25 && Math.abs(rawP - lastP) < 0.0005;

      curX = settled ? targetX : lerp(curX, targetX, 0.12);
      const velocity = settled ? 0 : diff * 0.025;
      track.style.transform = `translate3d(${curX.toFixed(1)}px, 0, 0)`;

      cards.forEach((c) => {
        const base = parseFloat(c.dataset.baseTilt);
        c.style.transform = `rotate(${(base + clamp(velocity, -6, 6)).toFixed(2)}deg)`;
      });

      if (Math.abs(rawP - lastP) > 0.002) {
        lastP = rawP;
        const idx = clamp(Math.round(rawP * (D.cocktails.length - 1)) + 1, 1, D.cocktails.length);
        if (fill) fill.style.width = `${(idx / D.cocktails.length) * 100}%`;
        if (counter) counter.textContent = `${String(idx).padStart(2, "0")} / ${String(D.cocktails.length).padStart(2, "0")}`;
      }

      if (settled) {
        reelRaf = 0;
        return;
      }
      reelRaf = requestAnimationFrame(loop);
    }

    function scheduleReel() {
      if (!reelRaf) reelRaf = requestAnimationFrame(loop);
    }

    function measure() {
      reelTop = outer.getBoundingClientRect().top + window.scrollY;
      reelSpan = Math.max(1, outer.offsetHeight - window.innerHeight);
      maxX = Math.max(0, track.scrollWidth - window.innerWidth + 96);
      scheduleReel();
    }
    measure();
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", scheduleReel, { passive: true });

    // Interactive Jelly Ribbon
    const wrap = document.getElementById("jelly-ribbon-wrap");
    const bgPath = document.getElementById("jelly-bg-path");
    const txtPath = document.getElementById("jelly-text-path");
    const txtPathEl = document.getElementById("jelly-textpath-el");
    if (!wrap || !bgPath || !txtPath) return;

    let ribbonVisible = false;
    let ribbonRaf = 0;
    let mouseX = -999, mouseY = 0;
    let t = 0, offset = 0;

    function tickRibbon() {
      if (!ribbonVisible) { ribbonRaf = 0; return; }
      t += 0.035;
      offset = (offset - 0.12) % 50;
      if (txtPathEl) txtPathEl.setAttribute("startOffset", `${offset}%`);

      const pts = [];
      for (let x = -40; x <= 1480; x += 120) {
        let y = 60 + Math.sin(x * 0.006 + t) * 14;
        const dx = Math.abs(x - mouseX);
        if (dx < 260) y += (1 - dx / 260) * mouseY;
        pts.push([x, y]);
      }
      let d = `M ${pts[0][0]} ${pts[0][1].toFixed(1)}`;
      for (let i = 1; i < pts.length - 1; i++) {
        const xc = (pts[i][0] + pts[i + 1][0]) / 2;
        const yc = (pts[i][1] + pts[i + 1][1]) / 2;
        d += ` Q ${pts[i][0]} ${pts[i][1].toFixed(1)}, ${xc.toFixed(1)} ${yc.toFixed(1)}`;
      }
      bgPath.setAttribute("d", d);
      txtPath.setAttribute("d", d);
      ribbonRaf = requestAnimationFrame(tickRibbon);
    }

    new IntersectionObserver((e) => {
      ribbonVisible = e[0].isIntersecting;
      if (ribbonVisible && !ribbonRaf) ribbonRaf = requestAnimationFrame(tickRibbon);
    }, { rootMargin: "120px 0px" }).observe(wrap);

    wrap.addEventListener("pointermove", (e) => {
      const r = wrap.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * 1440;
      mouseY = ((e.clientY - r.top) / r.height - 0.5) * 40;
    });
    wrap.addEventListener("pointerleave", () => { mouseX = -999; });
  }

  /* ------------------------------------------------------------------------
     7. OFFERS SLIDER
     ------------------------------------------------------------------------ */
  function initOffers() {
    const card = document.getElementById("offer-card");
    const dotsWrap = document.getElementById("offer-dots");
    if (!card || !dotsWrap) return;

    let idx = 0;
    let timer = null;

    function render(animate = false) {
      const o = D.offers[idx];
      if (animate) {
        card.classList.remove("is-flipping");
        void card.offsetWidth;
        card.classList.add("is-flipping");
      }
      card.innerHTML = `
        <div>
          <span class="offer-kicker">${o.kicker}</span>
          <h3 class="offer-title">${o.title}</h3>
          <div class="offer-highlight">${o.highlight}</div>
          <span class="offer-schedule">${o.schedule}</span>
          <div class="offer-meta-row">
            <a href="#booking" class="btn-yellow-pill">${o.cta}</a>
            <div class="offer-delivery"><strong>${o.promoLine1}</strong><br>${o.promoLine2}</div>
          </div>
        </div>
        <div class="offer-visual">
          <img src="${o.img}" alt="${o.title}" loading="lazy" />
          <div class="offer-stamp">
            <small>${o.stampTop}</small>
            <strong>${o.stampMid}</strong>
            <small>${o.stampBot}</small>
          </div>
        </div>
      `;
      dotsWrap.innerHTML = D.offers.map((_, i) =>
        `<button type="button" class="offer-dot ${i === idx ? "is-active" : ""}" aria-label="Offer ${i + 1}"></button>`
      ).join("");
      dotsWrap.querySelectorAll(".offer-dot").forEach((d, i) => {
        d.addEventListener("click", () => { idx = i; render(true); resetTimer(); });
      });
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(() => {
        idx = (idx + 1) % D.offers.length;
        render(true);
      }, 3600);
    }

    document.getElementById("offer-prev").addEventListener("click", () => {
      idx = (idx - 1 + D.offers.length) % D.offers.length;
      render(true);
      resetTimer();
    });
    document.getElementById("offer-next").addEventListener("click", () => {
      idx = (idx + 1) % D.offers.length;
      render(true);
      resetTimer();
    });

    card.addEventListener("mouseenter", () => { if (timer) clearInterval(timer); });
    card.addEventListener("mouseleave", resetTimer);

    render(false);
    resetTimer();
  }

  /* ------------------------------------------------------------------------
     8. THE MENU BOOK (SCROLL-DRIVEN 3D PAGE TURNS + SHARP FLAT PAGES)
     ------------------------------------------------------------------------ */
  function initMenuBook() {
    const outer = document.getElementById("menu-book-outer");
    const bookEl = document.getElementById("book-3d");
    const chipsEl = document.getElementById("book-chips");
    if (!outer || !bookEl || !chipsEl) return;

    const spreads = D.menuBook.spreads;
    // Build leaves: leaf 0 = Cover front + Welcome back; leaf 1..N = Right Menu front + Next Left Photo back
    const leaves = [];
    const totalLeaves = spreads.length;

    function buildRightFace(r) {
      return `
        <div class="book-chapter-head">
          <div class="book-chapter-title-wrap">
            <span class="book-chapter-cn">${r.cn}</span>
            <div>
              <span class="book-chapter-label">${r.chapterLabel}</span>
              <h3 class="book-chapter-h3">${r.title}</h3>
            </div>
          </div>
          <span class="book-stamp">${r.stamp}</span>
        </div>
        <div class="book-divider-wave"></div>
        <p class="book-subtitle">${r.subtitle}</p>
        <div class="book-items-list">
          ${r.items.map((item) => `
            <div class="book-item-row">
              <div class="book-item-top">
                <span class="diet-mark ${item.veg ? "is-veg" : ""}" style="transform:scale(0.75)"><span></span></span>
                <span class="book-item-name">${item.name}</span>
                <span class="book-leader"></span>
                <span class="book-item-price">${item.price}</span>
              </div>
              <div class="book-item-desc">${item.desc}</div>
            </div>
          `).join("")}
        </div>
        <div class="book-page-num">${r.pageNum}</div>
      `;
    }

    function buildLeftFace(l) {
      if (l.type === "welcome") {
        return `
          <div class="book-photo-box"><img src="${l.photo}" alt="Dim sum steamer" loading="lazy" /></div>
          <div class="book-cn-accent">${l.cn}</div>
          <h3 class="book-welcome-title">${l.title} <span class="text-yellow">${l.highlight}</span></h3>
          <p class="book-body-text">${l.body}</p>
          <div>
            ${l.toc.map((row) => `
              <div class="book-toc-row">
                <span class="book-toc-cn">${row.cn}</span>
                <span>${row.name}</span>
                <span class="book-leader"></span>
                <strong>${row.page}</strong>
              </div>
            `).join("")}
          </div>
          <div class="book-page-num">${l.pageNum}</div>
        `;
      }
      return `
        <div class="book-photo-box" style="height:62%"><img src="${l.photo}" alt="${l.title}" loading="lazy" /></div>
        <span class="book-chapter-label">${l.chapter}</span>
        <h3 class="book-chapter-h3" style="margin:4px 0 8px">${l.title}</h3>
        <p class="book-body-text">${l.caption}</p>
        <div class="book-page-num">${l.pageNum}</div>
      `;
    }

    for (let i = 0; i < totalLeaves; i++) {
      const leaf = document.createElement("div");
      leaf.className = "book-leaf";

      const front = document.createElement("div");
      front.className = "book-face book-face--front";
      if (i === 0) {
        front.classList.add("book-cover-face");
        front.innerHTML = `
          <div class="cover-emblem"><span>THE</span><span>WOK</span></div>
          <h3 class="cover-title">THE MENU</h3>
          <p class="cover-sub">CHINESE KITCHEN BY THE SEA</p>
        `;
      } else {
        front.innerHTML = buildRightFace(spreads[i - 1].right);
      }

      const back = document.createElement("div");
      back.className = "book-face book-face--back";
      back.innerHTML = buildLeftFace(spreads[i].left);

      leaf.appendChild(front);
      leaf.appendChild(back);
      bookEl.appendChild(leaf);
      leaves.push(leaf);
    }

    // Chapter Chips
    const chipBtns = D.menuBook.chapters.map((ch) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "book-chip";
      b.textContent = ch.label;
      b.addEventListener("click", () => scrollToChapter(ch.leafIndex));
      chipsEl.appendChild(b);
      return b;
    });

    let bookTop = 0, bookSpan = 1, p = 0, lastRenderedP = -1, bookRaf = 0;

    function scrollToChapter(leafIdx) {
      const frac = clamp(leafIdx / totalLeaves, 0, 1);
      window.scrollTo({ top: bookTop + frac * bookSpan, behavior: "smooth" });
    }

    document.getElementById("book-prev").addEventListener("click", () => {
      scrollToChapter(Math.max(0, Math.round(p) - 1));
    });
    document.getElementById("book-next").addEventListener("click", () => {
      scrollToChapter(Math.min(totalLeaves - 1, Math.round(p) + 1));
    });

    function tickBook() {
      const target = clamp(((window.scrollY - bookTop) / bookSpan) * totalLeaves, 0, totalLeaves);
      const near = Math.abs(target - p) < 0.0005;
      p = near ? target : lerp(p, target, 0.11);
      if (!near && lastRenderedP !== -1 && Math.abs(p - lastRenderedP) < 0.0002) {
        bookRaf = 0;
        return;
      }
      if (near && p === lastRenderedP) {
        bookRaf = 0;
        return;
      }
      lastRenderedP = p;

      let topRight = totalLeaves - 1;
      let topLeft = -1;

      leaves.forEach((leaf, i) => {
        const t = easeInOutCubic(clamp((p - i - 0.08) / 0.84, 0, 1));
        if (t === 0) {
          leaf.classList.add("is-flat");
          leaf.style.transform = "rotateY(0deg)";
          leaf.style.zIndex = totalLeaves - i;
          if (i < topRight) topRight = i;
        } else if (t === 1) {
          leaf.classList.add("is-flat");
          leaf.style.transform = "rotateY(-180deg)";
          leaf.style.zIndex = i + 1;
          if (i > topLeft) topLeft = i;
        } else {
          leaf.classList.remove("is-flat");
          const lift = Math.sin(Math.PI * t) * 28;
          leaf.style.transform = `translateZ(${lift.toFixed(1)}px) rotateY(${(-180 * t).toFixed(2)}deg)`;
          leaf.style.zIndex = totalLeaves + 10;
          leaf.style.visibility = "visible";
        }
      });

      // Top-of-pile culling for flat pages
      leaves.forEach((leaf, i) => {
        if (leaf.classList.contains("is-flat")) {
          const isTurned = p > i + 0.5;
          const visible = isTurned ? i === topLeft : i === topRight;
          leaf.style.visibility = visible ? "visible" : "hidden";
        }
      });

      // Center closed cover vs open spread (whole pixels for crisp text)
      const isMobile = window.innerWidth <= 768;
      if (!isMobile) {
        const openRatio = clamp(p * 1.4, 0, 1);
        const shiftX = Math.round((-0.25 + 0.25 * openRatio) * bookEl.offsetWidth);
        bookEl.style.transform = `translate3d(${shiftX}px, 0, 0)`;
      } else {
        bookEl.style.transform = "translate3d(0, 0, 0)";
      }

      const activeChapter = clamp(Math.round(p), 0, chipBtns.length - 1);
      chipBtns.forEach((b, idx) => b.classList.toggle("is-active", idx === activeChapter));

      if (near) {
        bookRaf = 0;
        return;
      }
      bookRaf = requestAnimationFrame(tickBook);
    }

    function scheduleBook() {
      if (!bookRaf) bookRaf = requestAnimationFrame(tickBook);
    }

    function measureBook() {
      bookTop = outer.getBoundingClientRect().top + window.scrollY;
      bookSpan = Math.max(1, outer.offsetHeight - window.innerHeight);
      scheduleBook();
    }
    measureBook();
    window.addEventListener("resize", measureBook, { passive: true });
    window.addEventListener("scroll", scheduleBook, { passive: true });
  }

  /* ------------------------------------------------------------------------
     9. EVERY NIGHT HAS A MOOD
     ------------------------------------------------------------------------ */
  function initMoodCards() {
    const viewport = document.getElementById("mood-marquee-viewport");
    const track = document.getElementById("mood-marquee-track");
    if (!viewport || !track) return;

    const doubled = [...D.barNights, ...D.barNights];
    doubled.forEach((item) => {
      const card = document.createElement("article");
      card.className = "mood-card";
      card.style.setProperty("--tilt", item.tilt);
      card.innerHTML = `
        <div class="mood-card-media">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
          <span class="mood-day-pill">${item.pill}</span>
        </div>
        <div class="mood-card-bar">
          <h3 class="mood-card-name">${item.title}</h3>
          <span class="mood-arrow">↗</span>
        </div>
        <div class="mood-details">
          <div class="mood-when-row"><span>When</span><strong>${item.when}</strong></div>
          <p class="mood-desc">${item.desc}</p>
        </div>
      `;

      card.addEventListener("mouseenter", () => viewport.classList.add("is-paused"));
      card.addEventListener("mouseleave", () => {
        if (!track.querySelector(".mood-card.is-open")) viewport.classList.remove("is-paused");
      });
      card.addEventListener("click", () => {
        const wasOpen = card.classList.contains("is-open");
        track.querySelectorAll(".mood-card").forEach((c) => c.classList.remove("is-open"));
        if (!wasOpen) {
          card.classList.add("is-open");
          viewport.classList.add("is-paused");
        } else {
          viewport.classList.remove("is-paused");
        }
      });

      track.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     11. BOOKING CARD
     ------------------------------------------------------------------------ */
  const bookingState = {
    dateLabel: "",
    time: D.timeSlots[3],
    zoneId: "terrace",
    guests: 2
  };

  function setBookingZone(zoneId) {
    bookingState.zoneId = zoneId;
    const zone = D.seatZones.find((z) => z.id === zoneId) || D.seatZones[0];

    document.querySelectorAll(".zone-chip").forEach((c) => c.classList.toggle("is-active", c.dataset.zone === zoneId));
    document.querySelectorAll(".venue-zone-3d").forEach((c) => c.classList.toggle("is-selected", c.dataset.zone === zoneId));

    const labelEl = document.getElementById("venue-selected-label");
    if (labelEl) labelEl.innerHTML = `Selected: <strong>${zone.name}</strong>`;

    const ticketZone = document.getElementById("ticket-zone");
    if (ticketZone) ticketZone.textContent = zone.name;
  }

  function initBooking() {
    const daysWrap = document.getElementById("booking-days");
    const timesWrap = document.getElementById("booking-times");
    const zonesWrap = document.getElementById("booking-zones");
    if (!daysWrap || !timesWrap || !zonesWrap) return;

    // Generate next 7 days; disable closed days from openingHours
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let pickedFirst = false;

    for (let i = 0; i < 7; i++) {
      const dt = new Date();
      dt.setDate(dt.getDate() + i);
      const dow = dt.getDay();
      const closed = D.openingHours[dow]?.closed;
      const label = i === 0 ? "Today" : `${dayNames[dow]} ${dt.getDate()}`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-chip";
      btn.textContent = closed ? `${label} (Closed)` : label;
      btn.disabled = !!closed;

      if (!closed && !pickedFirst) {
        pickedFirst = true;
        btn.classList.add("is-active");
        bookingState.dateLabel = label;
      }

      btn.addEventListener("click", () => {
        daysWrap.querySelectorAll(".choice-chip").forEach((c) => c.classList.remove("is-active"));
        btn.classList.add("is-active");
        bookingState.dateLabel = label;
        document.getElementById("ticket-date").textContent = label;
      });
      daysWrap.appendChild(btn);
    }

    // Time slots
    D.timeSlots.forEach((slot) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `choice-chip ${slot === bookingState.time ? "is-active" : ""}`;
      btn.textContent = slot;
      btn.addEventListener("click", () => {
        timesWrap.querySelectorAll(".choice-chip").forEach((c) => c.classList.remove("is-active"));
        btn.classList.add("is-active");
        bookingState.time = slot;
        document.getElementById("ticket-time").textContent = slot;
      });
      timesWrap.appendChild(btn);
    });

    // Seat zones
    D.seatZones.forEach((z) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `zone-chip ${z.id === bookingState.zoneId ? "is-active" : ""}`;
      btn.dataset.zone = z.id;
      btn.innerHTML = `
        <img src="${z.img}" alt="${z.name}" loading="lazy" />
        <strong>${z.name}</strong>
        <small>${z.sub}</small>
      `;
      btn.addEventListener("click", () => setBookingZone(z.id));
      zonesWrap.appendChild(btn);
    });

    // Guests stepper
    const guestsVal = document.getElementById("guests-val");
    const updateGuests = (delta) => {
      bookingState.guests = clamp(bookingState.guests + delta, 1, 20);
      guestsVal.textContent = bookingState.guests;
      document.getElementById("ticket-guests").textContent =
        `${bookingState.guests} ${bookingState.guests === 1 ? "Guest" : "Guests"}`;
    };
    document.getElementById("guests-dec").addEventListener("click", () => updateGuests(-1));
    document.getElementById("guests-inc").addEventListener("click", () => updateGuests(1));

    // Initial live ticket sync
    document.getElementById("ticket-date").textContent = bookingState.dateLabel;
    document.getElementById("ticket-time").textContent = bookingState.time;
    setBookingZone(bookingState.zoneId);

    // Submit -> stamp "REQUESTED"
    document.getElementById("booking-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("booking-name").value.trim();
      const phone = document.getElementById("booking-phone").value.trim();
      const feedback = document.getElementById("booking-feedback");
      if (!name || !phone) {
        feedback.textContent = "Please enter your name and phone number.";
        return;
      }
      const stamp = document.getElementById("booking-stamp");
      stamp.textContent = "REQUESTED";
      stamp.classList.add("is-requested");
      feedback.textContent = `Table requested for ${name} (${bookingState.guests} guests, ${bookingState.dateLabel} at ${bookingState.time}).`;
    });
  }

  /* ------------------------------------------------------------------------
     SCROLL-TRIGGERED REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const targets = document.querySelectorAll(
      ".section-header-center, .combo-card, .kitchen-hero-frame, .offer-card, .mood-card-shell, .booking-card"
    );
    if (!targets.length) return;
    targets.forEach((el, i) => {
      el.classList.add("reveal-up");
      if (el.classList.contains("combo-card")) {
        el.style.transitionDelay = `${(i % 4) * 70}ms`;
      }
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-inview");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    targets.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initTickers();
    initOpenStatus();
    initNavbar();
    initHeroTable();
    initPreloader();
    initModals();
    initSetTable();
    initKitchen();
    initDiningStrips();
    initCocktails();
    initOffers();
    initMenuBook();
    initMoodCards();
    initBooking();
    initScrollReveals();
  });
})();
