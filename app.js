/* ==========================================================================
   New Year 2027 · A Year in My Camera Roll
   Randomized photo archive + GSAP ScrollTrigger horizontal scrapbook
   ========================================================================== */

(function () {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IS_MOBILE = () => window.matchMedia("(max-width: 768px)").matches;

  /* ------------------------------------------------------------------------
     1 · ALL 10 UPLOADED PHOTOS (exact filenames & natural dimensions)
     ------------------------------------------------------------------------ */
  const RAW_PHOTOS = [
    { file: "Snapchat-1103400828.jpg", w: 1080, h: 1920, stamp: "'26 04 18" },
    { file: "Snapchat-1203541801.jpg", w: 720, h: 1280, stamp: "'26 05 27" },
    { file: "WhatsApp Image 2026-12-31 at 20.45.50.jpeg", w: 867, h: 1156, stamp: "'26 07 14" },
    { file: "WhatsApp Image 2026-12-31 at 20.45.51 (1).jpeg", w: 960, h: 1280, stamp: "'26 08 09" },
    { file: "WhatsApp Image 2026-12-31 at 20.45.51.jpeg", w: 960, h: 1280, stamp: "'26 09 02" },
    { file: "WhatsApp Image 2026-12-31 at 21.08.52.jpeg", w: 1200, h: 1600, stamp: "'26 10 11" },
    { file: "WhatsApp Image 2026-12-31 at 21.09.18.jpeg", w: 1200, h: 1600, stamp: "'26 10 28" },
    { file: "WhatsApp Image 2026-12-31 at 21.09.35.jpeg", w: 1200, h: 1600, stamp: "'26 11 15" },
    { file: "WhatsApp Image 2026-12-31 at 21.09.37.jpeg", w: 1200, h: 1600, stamp: "'26 12 06" },
    { file: "WhatsApp Image 2026-12-31 at 21.09.38.jpeg", w: 1200, h: 1600, stamp: "'26 12 31" }
  ];

  // Fisher-Yates shuffle so photos are distributed randomly on every visit
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const PHOTOS = shuffle(RAW_PHOTOS);
  // Helper to safely access any shuffled photo index (wraps cleanly)
  const photoAt = (idx) => PHOTOS[((idx % PHOTOS.length) + PHOTOS.length) % PHOTOS.length];

  function createImgEl(photo, { eager = false, alt = "Memory from our 2026 camera roll" } = {}) {
    const img = document.createElement("img");
    img.src = encodeURI(photo.file);
    img.alt = alt;
    img.width = photo.w;
    img.height = photo.h;
    img.loading = eager ? "eager" : "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      const parent = img.parentElement;
      if (parent) {
        parent.classList.add("is-broken");
        parent.innerHTML = "<span>memory saved ♡</span>";
      }
    });
    return img;
  }

  function photoBox(photo, { eager = false, stamp = false, ratio = null } = {}) {
    const box = document.createElement("div");
    box.className = "photo-box";
    box.style.aspectRatio = ratio || `${photo.w} / ${photo.h}`;
    box.appendChild(createImgEl(photo, { eager }));
    if (stamp) {
      const s = document.createElement("span");
      s.className = "date-stamp";
      s.textContent = photo.stamp;
      box.appendChild(s);
    }
    return box;
  }

  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  /* ------------------------------------------------------------------------
     2 · BUILD THE HORIZONTAL SCRAPBOOK ROLL
     ------------------------------------------------------------------------ */
  const mainLayer = document.getElementById("main");
  const decoLayer = document.getElementById("deco");
  const bgLayer = document.getElementById("bg");

  function buildScrapbook() {
    mainLayer.innerHTML = "";

    // --- SPREAD 0: Editorial Opening ---
    const s0 = el("div", "spread spread-title");
    s0.innerHTML = `
      <span class="eyebrow">ARCHIVE 2026 → 2027 · CAMERA ROLL</span>
      <h2 class="editorial-h">life lately, through my <em>favourite</em> lens.</h2>
      <p class="editorial-lead">A little archive of us, because apparently my camera roll has decided that you're its main character.</p>
    `;
    mainLayer.appendChild(s0);

    // --- SPREAD 1: Traditional Polaroid + Handwritten Annotation (Photo 0) ---
    const s1 = el("div", "spread");
    s1.style.gap = "34px";
    const p1 = el("figure", "polaroid reveal-photo");
    p1.style.setProperty("--w", "258px");
    p1.style.transform = "rotate(-3.2deg) translateY(-16px)";
    p1.appendChild(el("span", "tape top"));
    p1.appendChild(photoBox(photoAt(0), { eager: true, stamp: true, ratio: "3 / 4" }));
    p1.appendChild(el("figcaption", "cap", "main character energy ♡"));

    const ann1 = el("div", "annotation reveal-note");
    ann1.innerHTML = `
      <svg class="doodle-arrow" viewBox="0 0 90 48" aria-hidden="true"><use href="#arrow-doodle" /></svg>
      <p class="hand-note lg">A little proof that ordinary days can become the biggest memories if I'm with you 🥹</p>
    `;
    s1.append(p1, ann1);
    mainLayer.appendChild(s1);

    // --- SPREAD 2: Overlapping Photo Cluster (Photos 1 & 2) ---
    const s2 = el("div", "spread");
    const cluster = el("div", "cluster");

    const cPhotoA = el("figure", "polaroid reveal-photo");
    cPhotoA.style.setProperty("--w", "246px");
    cPhotoA.style.left = "0px";
    cPhotoA.style.top = "38px";
    cPhotoA.style.transform = "rotate(-5deg)";
    cPhotoA.appendChild(el("span", "tape corner-l cream"));
    cPhotoA.appendChild(photoBox(photoAt(1), { eager: true, ratio: "3 / 4" }));
    cPhotoA.appendChild(el("figcaption", "cap", "my favourite person"));

    const cPhotoB = el("div", "tilted-photo reveal-photo");
    cPhotoB.style.setProperty("--w", "242px");
    cPhotoB.style.left = "218px";
    cPhotoB.style.top = "146px";
    cPhotoB.style.transform = "rotate(4.5deg)";
    cPhotoB.appendChild(el("span", "tape corner-r"));
    cPhotoB.appendChild(photoBox(photoAt(2), { stamp: true, ratio: "3 / 4" }));

    const cNote = el("div", "quote-page reveal-note");
    cNote.style.position = "absolute";
    cNote.style.left = "255px";
    cNote.style.top = "14px";
    cNote.style.width = "245px";
    cNote.style.padding = "18px 20px";
    cNote.innerHTML = `<p class="hand-note">Life is sooo much better when you're with me.</p>`;

    cluster.append(cPhotoA, cPhotoB, cNote);
    s2.appendChild(cluster);
    mainLayer.appendChild(s2);

    // --- SPREAD 3: 35mm Horizontal Film Strip (Photos 3, 4, 5) ---
    const s3 = el("div", "spread");
    s3.style.flexDirection = "column";
    s3.style.justifyContent = "center";
    s3.style.gap = "20px";

    const strip = el("div", "film-strip reveal-photo");
    [3, 4, 5].forEach((idx, i) => {
      const frame = el("div", "film-frame");
      frame.appendChild(el("span", "film-num", `0${i + 1}A · 400`));
      frame.appendChild(photoBox(photoAt(idx), { ratio: "3 / 4" }));
      strip.appendChild(frame);
    });

    const stripNote = el("p", "hand-note lg reveal-note", "You make every photo and moment even more prettier 🎀");
    s3.append(strip, stripNote);
    mainLayer.appendChild(s3);

    // --- SPREAD 4: Large Edge-to-Edge Editorial Photograph (Photo 6) ---
    const s4 = el("div", "spread");
    const bleed = el("div", "bleed-spread reveal-photo");
    bleed.appendChild(createImgEl(photoAt(6)));
    bleed.appendChild(el("span", "date-stamp", photoAt(6).stamp));
    bleed.appendChild(
      el("div", "bleed-overlay", `<p class="hand-note">Mentally I'm still in this moment 🥹</p>`)
    );
    s4.appendChild(bleed);
    mainLayer.appendChild(s4);

    // --- SPREAD 5: Things I Manifest For Your Upcoming Year ---
    const s5 = el("div", "spread manifest-spread");
    const mIntro = el("div", "chapter-intro");
    mIntro.innerHTML = `
      <span class="eyebrow">CHAPTER 01 · 2027 WISHLIST</span>
      <h2 class="chapter-h">things I manifest for your upcoming year ✨</h2>
      <p class="chapter-sub">pinned right here so the universe sees it.</p>
    `;

    const mBoard = el("div", "manifest-board");
    const manifestNotes = [
      {
        cls: "sticky-pink",
        tape: "top cream",
        title: "Pretty girl privileges",
        body: "May you always have pretty things, pretty days and absolutely nothing to stress about (and if something ever stresses you out, yk whom to call 🥹)"
      },
      {
        cls: "scrap-cream",
        tape: "corner-r",
        title: "Capybara energy",
        body: "May you have the peace of a capybara, the ability to stay unbothered in every situation and absolutely zero unnecessary drama. Just chill, cute and thriving.",
        illus: `<svg class="m-illus capy" viewBox="0 0 200 150" aria-hidden="true"><use href="#capy" /></svg>`
      },
      {
        cls: "lined-blush",
        tape: "top",
        title: "Skincare era",
        body: "May your skin glow and breakouts vanish like they never existed. May every skincare product actually work and may your skin barrier remain stronger than your willpower to buy new skincare 😭",
        illus: `<svg class="m-illus serum" viewBox="0 0 120 160" aria-hidden="true"><use href="#serum" /></svg>`
      },
      {
        cls: "gold-card",
        tape: "corner-l cream",
        title: "Main character era",
        body: "May you get everything you've been silently wishing for, experience the prettiest little moments and have a year that feels like your favourite Taylor Swift album."
      }
    ];

    manifestNotes.forEach((n) => {
      const card = el("article", `m-note ${n.cls} reveal-note`);
      card.innerHTML = `
        <span class="tape ${n.tape}"></span>
        <h3>${n.title}</h3>
        <p>${n.body}</p>
        ${n.illus || ""}
      `;
      mBoard.appendChild(card);
    });

    s5.append(mIntro, mBoard);
    mainLayer.appendChild(s5);

    // --- SPREAD 6: Taped Scrapbook Paper Mount + Quote (Photo 7) ---
    const s6 = el("div", "spread");
    s6.style.gap = "36px";
    const mount = el("div", "paper-mount reveal-photo");
    mount.style.transform = "rotate(2deg)";
    mount.appendChild(el("span", "tape top"));
    const mountPhoto = el("div", "tilted-photo");
    mountPhoto.style.setProperty("--w", "240px");
    mountPhoto.style.transform = "rotate(-2.5deg)";
    mountPhoto.appendChild(photoBox(photoAt(7), { stamp: true, ratio: "3 / 4" }));
    mount.appendChild(mountPhoto);

    const braincellQuote = el("div", "quote-page reveal-note");
    braincellQuote.innerHTML = `
      <p class="serif-quote">“Our collective braincell deserves its own appreciation 😂”</p>
      <span class="mini-tag">archive note · verified fact</span>
    `;
    s6.append(mount, braincellQuote);
    mainLayer.appendChild(s6);

    // --- SPREAD 7: The Taylor Swift Corner ---
    const s7 = el("div", "spread ts-spread");
    const tsIntro = el("div", "ts-intro");
    const beads = [
      { t: "pink" }, { t: "gold" },
      { t: "bead-char", c: "B" }, { t: "bead-char", c: "E" }, { t: "bead-char", c: "S" },
      { t: "bead-char", c: "T" }, { t: "bead-char", c: "I" }, { t: "bead-char", c: "E" }, { t: "bead-char", c: "S" },
      { t: "blue" }, { t: "bead-char", c: "♡" }, { t: "pink" },
      { t: "bead-char", c: "2" }, { t: "bead-char", c: "7" }, { t: "gold" }
    ];
    const braceletHTML = beads
      .map((b) => `<span class="bead ${b.t}">${b.c || ""}</span>`)
      .join("");

    tsIntro.innerHTML = `
      <div class="era-pills">
        <span class="era-pill lover">lover pink</span>
        <span class="era-pill blue">1989 sky</span>
        <span class="era-pill gold">fearless gold</span>
      </div>
      <h2 class="chapter-h">In my favourite memories era, starring you.</h2>
      <div class="bracelet" aria-label="Friendship bracelet reading BESTIES 27">${braceletHTML}</div>
    `;

    const tsCards = el("div", "ts-cards");
    const tsMessages = [
      {
        cls: "lover",
        text: "May your year be filled with the kind of love, happiness and magic that makes everything feel like a fairytale."
      },
      {
        cls: "blue",
        text: "Here's to another year of iconic memories, questionable decisions and being the main characters."
      },
      {
        cls: "gold",
        text: "I hope you never stop being fearless about chasing the things that make you happy."
      },
      {
        cls: "lover",
        text: "Some friendships are worth more than all the friendship bracelets in the world. Ours is definitely one of them."
      }
    ];
    tsMessages.forEach((m) => {
      const c = el("article", `ts-card ${m.cls} reveal-note`, `<p>${m.text}</p>`);
      tsCards.appendChild(c);
    });

    // Add a random Polaroid inside the TS corner too (Photo 8)
    const tsPhoto = el("figure", "polaroid reveal-photo");
    tsPhoto.style.setProperty("--w", "220px");
    tsPhoto.style.transform = "rotate(3deg)";
    tsPhoto.appendChild(el("span", "tape top blue"));
    tsPhoto.appendChild(photoBox(photoAt(8), { ratio: "3 / 4" }));
    tsPhoto.appendChild(el("figcaption", "cap", "our favourite era ✨"));

    s7.append(tsIntro, tsCards, tsPhoto);
    mainLayer.appendChild(s7);

    // --- SPREAD 8: Our Greatest Hits — Inside Jokes ---
    const s8 = el("div", "spread hits-spread");
    const hIntro = el("div", "chapter-intro");
    hIntro.innerHTML = `
      <span class="eyebrow">CHAPTER 02 · ARCHIVE TAPES</span>
      <h2 class="chapter-h">the moments that live rent-free in my head</h2>
      <p class="chapter-sub">A highly unserious collection of our greatest hits.</p>
    `;
    s8.appendChild(hIntro);

    const hits = [
      {
        ep: "01",
        title: "The rickshaw incident 🚕",
        body: "Jab maine woh rikshaw wale uncle ko OB se NB chhodne bola tha and you laughed for the whole day 🤣",
        sticker: "I'M CRYING",
        sCls: "pink",
        rot: "-2.2deg",
        y: "-14px"
      },
      {
        ep: "02",
        title: "Professional comedians 😭",
        body: "Apan dono ko ABP khada bhi karde toh bhi hum haste rehte the 😭😭🤣🤣",
        sticker: "HELP",
        sCls: "blush",
        rot: "2.4deg",
        y: "20px"
      },
      {
        ep: "03",
        title: "Public safety announcement",
        body: "Naufil fearing us when we would be together 🙂‍↔️🙂‍↔️😂",
        sticker: "NO CONTEXT",
        sCls: "gold",
        rot: "-1.5deg",
        y: "-18px"
      },
      {
        ep: "04",
        title: "SL's finest entertainment",
        body: "Teasing Ayush Kunder in the SL 😂",
        sticker: "CORE MEMORY",
        sCls: "blue",
        rot: "1.9deg",
        y: "16px"
      },
      {
        ep: "05",
        title: "The mockup episode",
        body: "Teri aur Aryan ki masti mockup ke time jab mai tujhe bol rahi thi ki godi mai utha le aur woh baccho jaise upset horaha tha 😭🤣",
        sticker: "I'M CRYING",
        sCls: "pink",
        rot: "-2.4deg",
        y: "-10px"
      },
      {
        ep: "06",
        title: "Hema ma'am's dual standards",
        body: "Hema mam pehle apne ko bole ki shaant hona seekho aur fir uss ladki ko bolte hai ki smart bano 🤣🤣 bechari 😭😭",
        sticker: "CORE MEMORY",
        sCls: "gold",
        rot: "2deg",
        y: "14px"
      }
    ];

    hits.forEach((h, i) => {
      const card = el("article", "hit-card reveal-note");
      card.style.transform = `rotate(${h.rot}) translateY(${h.y})`;
      card.innerHTML = `
        <span class="sticker ${h.sCls}">${h.sticker}</span>
        <span class="hit-ep">EPISODE ${h.ep}</span>
        <h3 class="hit-title">${h.title}</h3>
        <p class="hit-body">${h.body}</p>
      `;
      s8.appendChild(card);

      // Interleave a Contact Sheet halfway through the inside jokes (using 4 random photos)
      if (i === 2) {
        const sheet = el("div", "contact-sheet reveal-photo");
        sheet.style.transform = "rotate(-1.8deg)";
        sheet.innerHTML = `
          <div class="contact-head">
            <span>CONTACT SHEET · ROLL 26</span>
            <span>EXP 01–04</span>
          </div>
          <div class="contact-grid"></div>
        `;
        const grid = sheet.querySelector(".contact-grid");
        [9, 0, 2, 5].forEach((pIdx, cIdx) => {
          const cell = el("div", "contact-cell");
          cell.appendChild(photoBox(photoAt(pIdx), { ratio: "3 / 4" }));
          cell.appendChild(el("span", "", `IMG_2026_${cIdx + 1}`));
          if (cIdx === 1) cell.appendChild(el("span", "red-circle"));
          grid.appendChild(cell);
        });
        s8.appendChild(sheet);
      }
    });
    mainLayer.appendChild(s8);

    // --- SPREAD 9: Things That Are So Us + Pre-letter Polaroid (Photo 9) ---
    const s9 = el("div", "spread us-spread");
    const usIntro = el("div", "chapter-intro");
    usIntro.innerHTML = `
      <span class="eyebrow">CHAPTER 03 · VERY SPECIFICALLY US</span>
      <h2 class="chapter-h">things that are so us ♡</h2>
      <p class="chapter-sub">a tiny pause before the soft part.</p>
    `;

    const usItems = [
      "Laughing at things nobody else understands.",
      "Turning the most ordinary day into an entire event.",
      "Having approximately 0 serious moments when we're together.",
      "Making plans and then making 17 more plans.",
      "Having stories that need a 45-minute explanation.",
      "Somehow always finding something to laugh about."
    ];

    const usList = el("div", "us-list");
    usItems.forEach((txt) => {
      usList.appendChild(el("div", "us-item reveal-note", `<p>${txt}</p>`));
    });

    const endPolaroid = el("figure", "polaroid reveal-photo");
    endPolaroid.style.setProperty("--w", "250px");
    endPolaroid.style.transform = "rotate(-2.8deg)";
    endPolaroid.appendChild(el("span", "tape top"));
    endPolaroid.appendChild(photoBox(photoAt(9), { stamp: true, ratio: "3 / 4" }));
    endPolaroid.appendChild(el("figcaption", "cap", "keep scrolling down ♡"));

    s9.append(usIntro, usList, endPolaroid);
    mainLayer.appendChild(s9);

    // Populate the final pinned photo inside the letter section with Snapchat-1203541801.jpg
    const finalFrame = document.getElementById("final-photo-frame");
    if (finalFrame) {
      finalFrame.innerHTML = "";
      const finalPhoto =
        RAW_PHOTOS.find((p) => p.file === "Snapchat-1203541801.jpg") || photoAt(4);
      finalFrame.appendChild(createImgEl(finalPhoto, { alt: "Our final pinned memory of 2026" }));
    }
  }

  /* ------------------------------------------------------------------------
     3 · PARALLAX BACKGROUND WASHES & FLOATING DECORATIONS
     ------------------------------------------------------------------------ */
  function buildDecorations(totalWidth) {
    bgLayer.innerHTML = "";
    bgLayer.style.width = `${Math.max(totalWidth * 0.65, 2400)}px`;

    const washes = [
      { left: "6%", top: "10%", w: 420, h: 420, bg: "#F8DCE8" },
      { left: "26%", top: "52%", w: 480, h: 420, bg: "#F3C6D7" },
      { left: "48%", top: "14%", w: 440, h: 440, bg: "#F4E1B6" },
      { left: "68%", top: "48%", w: 460, h: 420, bg: "#D4E6F6" },
      { left: "86%", top: "18%", w: 440, h: 440, bg: "#F8DCE8" }
    ];
    washes.forEach((w) => {
      const d = el("div", "bg-wash");
      Object.assign(d.style, {
        left: w.left,
        top: w.top,
        width: `${w.w}px`,
        height: `${w.h}px`,
        background: w.bg
      });
      bgLayer.appendChild(d);
    });

    decoLayer.innerHTML = "";
    const symbols = [
      { id: "bow", color: "#D99AB5", size: 58 },
      { id: "spark", color: "#D9A760", size: 26 },
      { id: "heart", color: "#E5A5BF", size: 22 },
      { id: "bow", color: "#F3C6D7", size: 48 },
      { id: "spark", color: "#D99AB5", size: 22 },
      { id: "heart", color: "#D99AB5", size: 20 }
    ];

    const count = Math.max(12, Math.floor(totalWidth / 520));
    for (let i = 0; i < count; i++) {
      const sym = symbols[i % symbols.length];
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "deco-el");
      svg.setAttribute("viewBox", sym.id === "bow" ? "0 0 100 60" : sym.id === "heart" ? "0 0 24 22" : "0 0 40 40");
      svg.style.width = `${sym.size}px`;
      svg.style.left = `${220 + i * 520}px`;
      svg.style.top = i % 2 === 0 ? `${7 + (i % 3) * 5}%` : `${79 + (i % 2) * 6}%`;
      svg.style.color = sym.color;
      svg.style.transform = `rotate(${(i % 2 === 0 ? -1 : 1) * (8 + (i % 4) * 4)}deg)`;
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttribute("href", `#${sym.id}`);
      svg.appendChild(use);
      decoLayer.appendChild(svg);
    }
  }

  /* ------------------------------------------------------------------------
     4 · GSAP + SCROLLTRIGGER HORIZONTAL CAMERA ROLL & LETTER ANIMATION
     ------------------------------------------------------------------------ */
  let scrollTween = null;

  function setupAnimations() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const roll = document.getElementById("roll");
    const track = document.getElementById("track");
    const meter = document.getElementById("meter");
    const mtxt = document.getElementById("mtxt");
    const mbar = document.getElementById("mbar");
    const cue = document.getElementById("scroll-cue");

    buildDecorations(track.scrollWidth);

    // Kill any previous triggers on resize
    ScrollTrigger.getAll().forEach((t) => t.kill());
    gsap.set([track, bgLayer, decoLayer], { clearProps: "transform" });

    if (!IS_MOBILE()) {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      scrollTween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: roll,
          pin: true,
          scrub: REDUCED_MOTION ? 0 : 1,
          end: () => `+=${getDistance()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const pct = Math.round(self.progress * 100);
            mtxt.textContent = `roll ${String(pct).padStart(2, "0")}%`;
            mbar.style.width = `${pct}%`;
            if (self.progress > 0.03) {
              cue.classList.remove("is-visible");
            }
          }
        }
      });

      // Parallax background (moves slower)
      gsap.to(bgLayer, {
        x: () => -getDistance() * 0.28,
        ease: "none",
        scrollTrigger: {
          trigger: roll,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: REDUCED_MOTION ? 0 : 1,
          invalidateOnRefresh: true
        }
      });

      // Parallax decorative floating bows/stars (moves slightly faster)
      gsap.to(decoLayer, {
        x: () => -getDistance() * 0.14,
        ease: "none",
        scrollTrigger: {
          trigger: roll,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: REDUCED_MOTION ? 0 : 1,
          invalidateOnRefresh: true
        }
      });

      // Subtle reveal animations tied to horizontal scroll
      if (!REDUCED_MOTION) {
        gsap.utils.toArray(".reveal-photo").forEach((item, idx) => {
          if (idx < 2) return; // keep opening photos immediately crisp
          gsap.from(item, {
            opacity: 0.2,
            scale: 0.94,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              containerAnimation: scrollTween,
              start: "left 92%",
              end: "left 62%",
              scrub: 0.6
            }
          });
        });

        gsap.utils.toArray(".reveal-note").forEach((note) => {
          gsap.from(note, {
            opacity: 0,
            y: 22,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: note,
              containerAnimation: scrollTween,
              start: "left 90%",
              end: "left 65%",
              scrub: 0.6
            }
          });
        });
      }
    } else {
      // Mobile: native horizontal touch scroll updates the progress meter
      roll.addEventListener(
        "scroll",
        () => {
          const max = Math.max(1, roll.scrollWidth - roll.clientWidth);
          const pct = Math.min(100, Math.round((roll.scrollLeft / max) * 100));
          mtxt.textContent = `roll ${String(pct).padStart(2, "0")}%`;
          mbar.style.width = `${pct}%`;
          if (pct > 3) cue.classList.remove("is-visible");
        },
        { passive: true }
      );
      const cueTxt = cue.querySelector("span");
      if (cueTxt) cueTxt.textContent = "swipe to unroll";
    }

    // --- FINAL LETTER ANIMATION ---
    if (!REDUCED_MOTION) {
      gsap.from("#pinned-wrap", {
        y: -40,
        scale: 1.06,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#letter",
          start: "top 75%",
          once: true
        }
      });

      gsap.from("#letter-paper", {
        scaleY: 0.88,
        opacity: 0,
        duration: 0.95,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#letter-paper",
          start: "top 80%",
          once: true
        }
      });

      gsap.from("#letter .lline", {
        opacity: 0,
        y: 16,
        stagger: 0.14,
        duration: 0.75,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#letter-paper",
          start: "top 72%",
          once: true
        }
      });
    }

    // Hide camera-roll meter once deep inside the letter
    ScrollTrigger.create({
      trigger: "#letter",
      start: "top 65%",
      onEnter: () => meter.classList.remove("is-visible"),
      onLeaveBack: () => meter.classList.add("is-visible")
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5 · MUSIC PLAYER (Yaar Mere · Darshan Raval)
     ------------------------------------------------------------------------ */
  let localAudioReady = false;

  function setupMusic() {
    const widget = document.getElementById("music-widget");
    const toggle = document.getElementById("music-toggle");
    const drawer = document.getElementById("music-drawer");
    const stateTxt = document.getElementById("music-state");
    const audio = document.getElementById("bg-audio");
    if (!widget || !toggle || !drawer || !audio) return;

    audio.addEventListener("canplay", () => {
      localAudioReady = true;
    });

    audio.addEventListener("play", () => {
      widget.classList.add("is-playing");
      stateTxt.textContent = "pause";
    });

    audio.addEventListener("pause", () => {
      widget.classList.remove("is-playing");
      stateTxt.textContent = "play";
    });

    toggle.addEventListener("click", () => {
      if (localAudioReady) {
        if (audio.paused) {
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
        return;
      }
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      toggle.setAttribute("aria-expanded", String(willOpen));
      stateTxt.textContent = willOpen ? "hide" : "play";
    });
  }

  function revealMusicOnOpen() {
    const widget = document.getElementById("music-widget");
    const drawer = document.getElementById("music-drawer");
    const toggle = document.getElementById("music-toggle");
    const stateTxt = document.getElementById("music-state");
    const audio = document.getElementById("bg-audio");
    if (!widget) return;

    widget.classList.add("is-visible");
    if (audio && localAudioReady) {
      audio.volume = 0.65;
      audio.play().catch(() => {});
    } else if (drawer && toggle && stateTxt) {
      // Open the Spotify mini-player drawer so she can tap play in one click
      drawer.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      stateTxt.textContent = "hide";
    }
  }

  /* ------------------------------------------------------------------------
     6 · INTRO CAMERA INTERACTION & FLASH TRANSITION
     ------------------------------------------------------------------------ */
  function setupIntro() {
    const intro = document.getElementById("intro");
    const cam = document.getElementById("cam");
    const openBtn = document.getElementById("open");
    const flash = document.getElementById("flash");
    const meter = document.getElementById("meter");
    const cue = document.getElementById("scroll-cue");

    let opened = false;

    function openCameraRoll() {
      if (opened) return;
      opened = true;

      if (REDUCED_MOTION || typeof gsap === "undefined") {
        intro.classList.add("is-gone");
        document.body.classList.remove("locked");
        meter.classList.add("is-visible");
        cue.classList.add("is-visible");
        revealMusicOnOpen();
        setupAnimations();
        return;
      }

      const tl = gsap.timeline();
      tl.to(cam, { scale: 0.94, rotate: -2, duration: 0.14, ease: "power2.in" })
        .to(cam, { scale: 1.06, rotate: 0, duration: 0.22, ease: "back.out(2)" })
        .to(flash, { opacity: 1, duration: 0.1, ease: "power1.in" }, "-=0.06")
        .add(() => {
          intro.classList.add("is-gone");
          document.body.classList.remove("locked");
          window.scrollTo(0, 0);
          setupAnimations();
          ScrollTrigger.refresh();
          revealMusicOnOpen();
        })
        .to(flash, { opacity: 0, duration: 0.65, ease: "power2.out" })
        .add(() => {
          meter.classList.add("is-visible");
          cue.classList.add("is-visible");
        }, "-=0.3");
    }

    openBtn.addEventListener("click", openCameraRoll);
    cam.addEventListener("click", openCameraRoll);

    // Subtle cursor tilt on camera
    if (!REDUCED_MOTION) {
      intro.addEventListener("mousemove", (e) => {
        const dx = (e.clientX / window.innerWidth - 0.5) * 10;
        const dy = (e.clientY / window.innerHeight - 0.5) * 8;
        cam.style.transform = `rotateY(${dx}deg) rotateX(${-dy}deg)`;
      });
    }

    // Rewind button at the end of the letter
    const replayBtn = document.getElementById("replay-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------------
     7 · INIT
     ------------------------------------------------------------------------ */
  buildScrapbook();
  setupMusic();
  setupIntro();

  // Refresh ScrollTrigger cleanly on resize once unlocked
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    if (document.body.classList.contains("locked")) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      setupAnimations();
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    }, 220);
  });
})();
