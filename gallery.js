/* Project photo galleries. A thumbnail with data-gallery="<name>" opens a
   lightbox that steps through GALLERIES[<name>]. Add a new project by adding
   an entry here and a matching button in the page. */
const GALLERIES = {
  forte: [
    { src: "assets/forte-01.jpg", w: 884, h: 1174, cap: "ForTe, assembled" },
    { src: "assets/forte-02.jpg", w: 1400, h: 1120, cap: "Machined parts laid out before assembly" },
    { src: "assets/forte-03.jpg", w: 1300, h: 1400, cap: "The parts and partial assembly, from above" },
    { src: "assets/forte-04.jpg", w: 1400, h: 1180, cap: "Motor bring-up bench: two actuators, the CAN board, and a bench supply" },
    { src: "assets/forte-05.jpg", w: 1050, h: 1400, cap: "Teensy-based CAN board" },
    { src: "assets/forte-06.jpg", w: 1400, h: 1215, cap: "Two actuators on a printed test mount" },
    { src: "assets/forte-07.jpg", w: 1400, h: 1173, cap: "Encoder board wired to an STM32 Nucleo" },
  ],
  gait: [
    { src: "assets/thesis-01.jpg", w: 1427, h: 1032, cap: "(a) PresToe walking (photo: DARoS Lab, UMass Amherst). (b) The sagittal model in a similar pose." },
    { src: "assets/thesis-02.jpg", w: 710, h: 874, cap: "PresToe in the MuJoCo viewer" },
    { src: "assets/thesis-03.jpg", w: 1434, h: 635, cap: "Stance-foot contact phases for the toe robot (top) and the rigid-foot robot (bottom)" },
    { src: "assets/thesis-04.jpg", w: 1422, h: 583, cap: "Torque cost and mechanical cost of transport of the feasible gaits, 24 restarts per robot and condition" },
    { src: "assets/thesis-05.jpg", w: 1399, h: 628, cap: "Where the torque cost goes (a) and how stance time splits across contact phases (b), rigid (R) vs. toe (A)" },
  ],
  fpga: [
    { src: "assets/arty-01.jpg", w: 1400, h: 1192, cap: "The Arty A7 board" },
    { src: "assets/arty-02.png", w: 1600, h: 564, cap: "Vivado block design: MicroBlaze with an AXI timer for PWM, the XADC, GPIO, and a UART" },
  ],
  lab: [
    { src: "assets/lab-01.jpg", w: 1390, h: 1149, cap: "A motor and motor controller on a test stand for FOC calibration and tuning" },
    { src: "assets/lab-02.jpg", w: 516, h: 1256, cap: "A PresToe leg hung up for limb-control testing" },
    { src: "assets/lab-05.jpg", w: 440, h: 1124, cap: "The same leg hanging with the knee straightened" },
    { src: "assets/lab-03.jpg", w: 540, h: 1148, cap: "The leg lowered to the ground" },
    { src: "assets/lab-04.png", w: 903, h: 446, cap: "PD gains set from each motor's reflected armature, a 10 Hz natural frequency, and a damping ratio of 2" },
  ],
  powerboard: [
    { src: "assets/power-02.jpg", w: 1350, h: 1345, cap: "KiCad 3D view of the 48V power board" },
    { src: "assets/power-01.png", w: 1460, h: 1098, cap: "Multisim model of the 48V high-side MOSFET switch and inrush control" },
    { src: "assets/power-03.jpg", w: 1155, h: 780, cap: "The UMass Robotics Team quadruped in MuJoCo" },
    { src: "assets/power-04.png", w: 1107, h: 600, cap: "MOSFET transient thermal impedance curve from the datasheet" },
  ],
  parakeyt: [
    { src: "assets/parakeyt-06.png", w: 670, h: 670, cap: "The ParaKeyt logo" },
    { src: "assets/parakeyt-07.png", w: 1243, h: 507, cap: "The generation pipeline: user options become a schematic, a routed PCB, a case model, and firmware" },
    { src: "assets/parakeyt-01.jpg", w: 1112, h: 1014, cap: "The ParaKeyt reference board: 16 Hall-effect sensors with an RP2040-Zero" },
    { src: "assets/parakeyt-02.jpg", w: 1442, h: 1100, cap: "Plates, PCBs, keycaps, and a finished keyboard from the project" },
    { src: "assets/parakeyt-03.jpg", w: 1840, h: 810, cap: "A full keyboard PCB from the generator, in the KiCad 3D viewer" },
    { src: "assets/parakeyt-04.png", w: 1770, h: 1216, cap: "Reference board schematic: Hall sensors in a 4×4 matrix read through two TLA2528 ADCs" },
    { src: "assets/parakeyt-05.jpg", w: 908, h: 1014, cap: "Generated plate and case in CadQuery" },
  ],
  lunabotics: [
    { video: "assets/luna-01.mp4", src: "assets/luna-01.jpg", w: 360, h: 640, cap: "Bucket-ladder excavator running on the bench" },
    { video: "assets/luna-02.mp4", src: "assets/luna-02.jpg", w: 360, h: 854, cap: "The bucket ladder dumping material into the collection bin" },
  ],
  asic: [
    { src: "assets/asic-01.jpg", w: 1248, h: 1218, cap: "Placed-and-routed layout of the sensor hub in 45 nm" },
    { src: "assets/asic-02.png", w: 1460, h: 1044, cap: "Block diagram: SPI, PWM, and ADC inputs pass through 2-FF synchronizers into a register file that the robot CPU reads over SPI" },
    { src: "assets/asic-03.png", w: 1124, h: 578, cap: "Readout over time from a test run" },
  ],
  prestoe: [
    { video: "assets/mimic-01.mp4", src: "assets/mimic-01.jpg", w: 1152, h: 652, cap: "A trained imitation policy walking PresToe in MuJoCo" },
    { video: "assets/mimic-02.mp4", src: "assets/mimic-02.jpg", w: 1152, h: 672, cap: "Training: many copies of PresToe learning the motion in parallel" },
    { video: "assets/mimic-03.mp4", src: "assets/mimic-03.jpg", w: 502, h: 478, cap: "The retargeted motion-capture reference for PresToe" },
    { video: "assets/mimic-04.mp4", src: "assets/mimic-04.jpg", w: 956, h: 544, cap: "Tracking the reference motion in Isaac Lab" },
    { src: "assets/mimic-05.png", w: 1839, h: 780, cap: "Tracking rewards for each term during training" },
    { src: "assets/mimic-06.png", w: 1651, h: 522, cap: "Mean reward and episode length during training; episodes reach the 500-step limit" },
  ],
  cvpipe: [
    { src: "assets/cv-01.jpg", w: 1348, h: 1696, cap: "Feature matches, RANSAC inliers, and the stitched panorama" },
    { src: "assets/cv-02.jpg", w: 1348, h: 1912, cap: "Harris corner response (top) and the detected corners (bottom)" },
  ],
  uhpc: [
    { src: "assets/uhpc-01.jpg", w: 1176, h: 622, cap: "The floating offshore wind turbine model with its semi-submersible platform" },
  ],
};

(() => {
  const small = src => src.replace(/\.(jpg|png)$/, "-s.jpg");
  const loaded = new Set();       // full-size images already decoded
  const pending = new Map();      // src -> Promise
  function load(src) {
    if (pending.has(src)) return pending.get(src);
    const im = new Image();
    im.decoding = "async";
    const p = new Promise(res => {
      im.onload = () => { loaded.add(src); res(true); };
      im.onerror = () => res(false);
    });
    im.src = src;
    pending.set(src, p);
    return p;
  }
  function preloadGallery(name) {
    (GALLERIES[name] || []).forEach((p, k) => { load(small(p.src)); if (k < 3) load(p.src); });
    const v = (GALLERIES[name] || []).find(p => p.video);
    if (v && !pending.has(v.video)) { const l = document.createElement("link"); l.rel = "preload"; l.as = "fetch"; l.href = v.video; document.head.appendChild(l); pending.set(v.video, 1); }
  }

  let box, img, vid, cap, count, strip, spin, list = [], i = 0, lastFocus = null;

  function build() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.hidden = true;
    box.innerHTML =
      '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure><div class="lb-frame"><img alt=""><video playsinline muted loop controls preload="auto" hidden></video><span class="lb-spin" aria-hidden="true"></span></div>' +
      '<figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure>' +
      '<button class="lb-next" aria-label="Next photo">&#8250;</button>' +
      '<div class="lb-strip"></div>';
    document.body.appendChild(box);
    img = box.querySelector(".lb-frame img");
    vid = box.querySelector(".lb-frame video");
    vid.addEventListener("playing", () => { spin.hidden = true; });
    spin = box.querySelector(".lb-spin");
    cap = box.querySelector(".lb-cap");
    count = box.querySelector(".lb-count");
    strip = box.querySelector(".lb-strip");
    box.querySelector(".lb-close").onclick = close;
    box.querySelector(".lb-prev").onclick = () => show(i - 1);
    box.querySelector(".lb-next").onclick = () => show(i + 1);
    box.addEventListener("click", e => { if (e.target === box || e.target.tagName === "FIGURE") close(); });
    let x0 = null;
    box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    document.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(i + 1);
      else if (e.key === "ArrowLeft") show(i - 1);
    });
  }

  function fit() {
    const it = list[i]; if (!it || !it.w) return;
    const narrow = innerWidth <= 640;
    const maxW = innerWidth - (narrow ? 16 : 128), maxH = innerHeight - 180;
    const k = Math.min(maxW / it.w, maxH / it.h, narrow ? 3 : 1.6);
    for (const el of [img, vid]) {
      el.style.width = Math.round(it.w * k) + "px";
      el.style.height = Math.round(it.h * k) + "px";
    }
  }
  addEventListener("resize", () => { if (box && !box.hidden) fit(); });

  function show(n) {
    i = (n + list.length) % list.length;
    const item = list[i], want = i;
    cap.textContent = item.cap;
    count.textContent = (i + 1) + " / " + list.length;
    img.alt = item.cap;
    [...strip.children].forEach((t, k) => t.classList.toggle("on", k === i));
    const on = strip.children[i];
    if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
    vid.pause();
    if (item.video) {
      img.hidden = true; vid.hidden = false; spin.hidden = false;
      vid.poster = item.src; vid.src = item.video; fit();
      const p = vid.play(); if (p) p.catch(() => { spin.hidden = true; });
      return;
    }
    vid.hidden = true; vid.removeAttribute("src"); vid.load(); img.hidden = false;
    if (loaded.has(item.src)) {
      img.src = item.src; img.classList.remove("lo"); spin.hidden = true;
      fit();
    } else {
      img.src = small(item.src); img.classList.add("lo"); spin.hidden = false;
      fit();
      load(item.src).then(() => {
        if (i !== want || box.hidden) return;
        img.src = item.src; img.classList.remove("lo"); spin.hidden = true;
      });
    }
    [i + 1, i - 1, i + 2].forEach(k => { const n = list[(k + list.length) % list.length]; if (!n.video) load(n.src); });
  }

  function open(name, start) {
    list = GALLERIES[name] || [];
    if (!list.length) return;
    if (!box) build();
    strip.innerHTML = "";
    list.forEach((p, k) => {
      const t = document.createElement("button");
      t.type = "button";
      t.setAttribute("aria-label", "Photo " + (k + 1));
      t.innerHTML = '<img src="' + small(p.src) + '" alt="" width="64" height="64">';
      if (p.video) t.classList.add("vid");
      t.onclick = () => show(k);
      strip.appendChild(t);
    });
    lastFocus = document.activeElement;
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    show(start || 0);
    box.querySelector(".lb-close").focus({ preventScroll: true });
  }

  function close() {
    box.hidden = true;
    vid.pause();
    document.documentElement.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-gallery]").forEach(el => {
    const name = el.dataset.gallery;
    el.addEventListener("click", e => { e.preventDefault(); open(name, 0); });
    ["pointerenter", "focus", "touchstart"].forEach(ev =>
      el.addEventListener(ev, () => preloadGallery(name), { once: true, passive: true }));
  });

  // once the page is idle, fetch the small previews so the lightbox opens instantly
  const idle = window.requestIdleCallback || (f => setTimeout(f, 1500));
  window.addEventListener("load", () => idle(() =>
    document.querySelectorAll("[data-gallery]").forEach(el => {
      const g = GALLERIES[el.dataset.gallery];
      if (g) g.forEach(p => load(small(p.src)));
    })));
})();
