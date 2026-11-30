/* Project photo galleries. A thumbnail with data-gallery="<name>" opens a
   lightbox that steps through GALLERIES[<name>]. Add a new project by adding
   an entry here and a matching button in the page. */
const GALLERIES = {
  forte: [
    { src: "assets/forte-01.jpg", cap: "ForTe, assembled" },
    { src: "assets/forte-02.jpg", cap: "Machined parts laid out before assembly" },
    { src: "assets/forte-03.jpg", cap: "The parts and partial assembly, from above" },
    { src: "assets/forte-04.jpg", cap: "Motor bring-up bench: two actuators, the CAN board, and a bench supply" },
    { src: "assets/forte-05.jpg", cap: "Teensy-based CAN board" },
    { src: "assets/forte-06.jpg", cap: "Two actuators on a printed test mount" },
    { src: "assets/forte-07.jpg", cap: "Encoder board wired to an STM32 Nucleo" },
  ],
  gait: [
    { src: "assets/thesis-01.jpg", cap: "(a) PresToe walking (photo: DARoS Lab, UMass Amherst). (b) The sagittal model in a similar pose." },
    { src: "assets/thesis-02.jpg", cap: "PresToe in the MuJoCo viewer" },
    { src: "assets/thesis-03.jpg", cap: "Stance-foot contact phases for the toe robot (top) and the rigid-foot robot (bottom)" },
    { src: "assets/thesis-04.jpg", cap: "Torque cost and mechanical cost of transport of the feasible gaits, 24 restarts per robot and condition" },
    { src: "assets/thesis-05.jpg", cap: "Where the torque cost goes (a) and how stance time splits across contact phases (b), rigid (R) vs. toe (A)" },
  ],
  fpga: [
    { src: "assets/arty-01.jpg", cap: "The Arty A7 board" },
    { src: "assets/arty-02.png", cap: "Vivado block design: MicroBlaze with an AXI timer for PWM, the XADC, GPIO, and a UART" },
  ],
  lab: [
    { src: "assets/lab-01.jpg", cap: "A motor and motor controller on a test stand for FOC calibration and tuning" },
    { src: "assets/lab-02.jpg", cap: "A PresToe leg hung up for limb-control testing" },
    { src: "assets/lab-03.jpg", cap: "The same leg lowered to the ground" },
    { src: "assets/lab-04.png", cap: "PD gains set from each motor's reflected armature, a 10 Hz natural frequency, and a damping ratio of 2" },
  ],
  powerboard: [
    { src: "assets/power-01.png", cap: "Multisim model of the 48V high-side MOSFET switch and inrush control" },
  ],
};

(() => {
  let box, img, cap, count, strip, list = [], i = 0, lastFocus = null;

  function build() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.hidden = true;
    box.innerHTML =
      '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
      '<figure><img alt=""><figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure>' +
      '<button class="lb-next" aria-label="Next photo">&#8250;</button>' +
      '<div class="lb-strip"></div>';
    document.body.appendChild(box);
    img = box.querySelector("img");
    cap = box.querySelector(".lb-cap");
    count = box.querySelector(".lb-count");
    strip = box.querySelector(".lb-strip");
    box.querySelector(".lb-close").onclick = close;
    box.querySelector(".lb-prev").onclick = () => show(i - 1);
    box.querySelector(".lb-next").onclick = () => show(i + 1);
    box.addEventListener("click", e => { if (e.target === box) close(); });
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

  function show(n) {
    i = (n + list.length) % list.length;
    img.src = list[i].src;
    img.alt = list[i].cap;
    cap.textContent = list[i].cap;
    count.textContent = (i + 1) + " / " + list.length;
    [...strip.children].forEach((t, k) => t.classList.toggle("on", k === i));
    const on = strip.children[i];
    if (on) on.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    [i + 1, i - 1].forEach(k => { new Image().src = list[(k + list.length) % list.length].src; });
  }

  function open(name, start) {
    list = GALLERIES[name] || [];
    if (!list.length) return;
    if (!box) build();
    strip.innerHTML = "";
    list.forEach((p, k) => {
      const t = document.createElement("button");
      t.setAttribute("aria-label", "Photo " + (k + 1));
      t.innerHTML = '<img src="' + p.src + '" alt="" loading="lazy">';
      t.onclick = () => show(k);
      strip.appendChild(t);
    });
    lastFocus = document.activeElement;
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    show(start || 0);
    box.querySelector(".lb-close").focus();
  }

  function close() {
    box.hidden = true;
    document.documentElement.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-gallery]").forEach(el => {
    el.addEventListener("click", () => open(el.dataset.gallery, 0));
  });
})();
