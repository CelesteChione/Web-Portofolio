document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. MENU DRAWER & PAGE SWITCHER
     ========================================================= */
  const menuOpenBtn = document.getElementById("menuOpenBtn");
  const menuCloseBtn = document.getElementById("menuCloseBtn");
  const menuDrawer = document.getElementById("menuDrawer");
  const menuBackdrop = document.getElementById("menuBackdrop");
  const homeNavLinks = document.getElementById("homeNavLinks");

  const pageHome = document.getElementById("page-home");
  const pagePartisi = document.getElementById("page-partisi");
  const drawerItems = document.querySelectorAll(".menu-drawer__item");
  const switchTriggers = document.querySelectorAll("[data-switch-page]");

  let currentPage = "home";

  function openMenu() {
    menuDrawer.classList.add("is-open");
    menuBackdrop.classList.add("is-open");
    menuDrawer.setAttribute("aria-hidden", "false");
    menuOpenBtn.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    menuDrawer.classList.remove("is-open");
    menuBackdrop.classList.remove("is-open");
    menuDrawer.setAttribute("aria-hidden", "true");
    menuOpenBtn.setAttribute("aria-expanded", "false");
  }

  function switchPage(targetPage) {
    if (targetPage === currentPage) {
      closeMenu();
      return;
    }

    currentPage = targetPage;
    const isHome = targetPage === "home";

    pageHome.hidden = !isHome;
    pagePartisi.hidden = isHome;

    if (homeNavLinks) {
      homeNavLinks.style.display = isHome ? "" : "none";
    }

    drawerItems.forEach((item) => {
      item.classList.toggle("is-active", item.dataset.switchPage === targetPage);
    });

    closeMenu();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (isHome) {
      requestAnimationFrame(() => {
        updateScrollAnimations();
      });
    }
  }

  menuOpenBtn?.addEventListener("click", openMenu);
  menuCloseBtn?.addEventListener("click", closeMenu);
  menuBackdrop?.addEventListener("click", closeMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuDrawer.classList.contains("is-open")) {
      closeMenu();
    }
  });

  switchTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const target = trigger.dataset.switchPage;
      if (target) switchPage(target);
    });
  });

  document.querySelectorAll("[data-page-link='home']").forEach((link) => {
    link.addEventListener("click", () => {
      if (currentPage !== "home") {
        switchPage("home");
      }
    });
  });

  /* =========================================================
     2. WHY? INFORMATION SYSTEM — AUTO-ROTATING 3-PHOTO STACK
     ========================================================= */
  const whyPhotos = Array.from(document.querySelectorAll("#whyCarousel .why-photo"));
  let activeFrontIdx = 0;

  function rotateWhyPhotos() {
    if (whyPhotos.length !== 3) return;
    activeFrontIdx = (activeFrontIdx + 2) % 3;
    const rightIdx = (activeFrontIdx + 1) % 3;
    const leftIdx = (activeFrontIdx + 2) % 3;

    whyPhotos.forEach((el, idx) => {
      el.classList.remove("pos-front", "pos-right", "pos-left");
      if (idx === activeFrontIdx) {
        el.classList.add("pos-front");
      } else if (idx === rightIdx) {
        el.classList.add("pos-right");
      } else if (idx === leftIdx) {
        el.classList.add("pos-left");
      }
    });
  }

  if (whyPhotos.length === 3) {
    setInterval(rotateWhyPhotos, 3200);
  }

  /* =========================================================
     3. PARTISI CATEGORY FILTERS
     ========================================================= */
  const filterPills = document.querySelectorAll(".filter-pill");
  const materiCards = document.querySelectorAll(".materi-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((btn) => btn.classList.remove("is-active"));
      pill.classList.add("is-active");

      materiCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.display = match ? "flex" : "none";
      });
    });
  });

  /* =========================================================
     3b. FUN ROTATOR — Slide Up/Down Word Loop
     ========================================================= */
  const funRotator = document.getElementById("funRotator");
  const FUN_WORDS = ["fun", "creativity", "passion", "curiosity", "magic", "wonder"];
  let funIdx = 0;

  if (funRotator) {
    while (funRotator.children.length > 1) {
      funRotator.removeChild(funRotator.lastChild);
    }

    const wordEl = funRotator.querySelector(".fun-rotator__word");
    funRotator.style.display = "inline-block";
    funRotator.style.overflow = "hidden";
    funRotator.style.verticalAlign = "bottom";

    if (wordEl) {
      wordEl.classList.add("is-active");
      wordEl.textContent = FUN_WORDS[0];
      wordEl.style.display = "inline-block";
      wordEl.style.transform = "translateY(0)";
      wordEl.style.opacity = "1";
    }

    function slideToNextWord() {
      if (!wordEl) return;
      funIdx = (funIdx + 1) % FUN_WORDS.length;
      const nextWord = FUN_WORDS[funIdx];

      wordEl.style.transition =
        "transform 0.38s cubic-bezier(.55,0,1,.45), opacity 0.38s cubic-bezier(.55,0,1,.45)";
      wordEl.style.transform = "translateY(-100%)";
      wordEl.style.opacity = "0";

      setTimeout(() => {
        wordEl.textContent = nextWord;
        wordEl.style.transition = "none";
        wordEl.style.transform = "translateY(100%)";
        wordEl.style.opacity = "0";

        void wordEl.offsetWidth;

        wordEl.style.transition =
          "transform 0.46s cubic-bezier(.22,1,.36,1), opacity 0.46s cubic-bezier(.22,1,.36,1)";
        wordEl.style.transform = "translateY(0)";
        wordEl.style.opacity = "1";
      }, 380);
    }

    setInterval(slideToNextWord, 2600);
  }

  /* =========================================================
     3c. TEXT SCRAMBLE REVEAL
     ========================================================= */
  const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$&?*";

  function pickRandomScrambleChar(str) {
    return str[Math.floor(Math.random() * str.length)];
  }

  function getScrambleDuration(text) {
    return Math.min(2600, Math.max(700, text.length * 16));
  }

  function scrambleReveal(el, targetWord, duration, restoreHtml) {
    const totalFrames = Math.round(duration / 40);
    let frame = 0;

    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;

      let result = "";
      for (let i = 0; i < targetWord.length; i++) {
        const charProgress = progress * targetWord.length - i;
        if (targetWord[i] === " ") {
          result += " ";
        } else if (charProgress >= 1) {
          result += targetWord[i];
        } else {
          result += pickRandomScrambleChar(SCRAMBLE_CHARS);
        }
      }

      el.textContent = result;

      if (frame >= totalFrames) {
        clearInterval(timer);
        if (restoreHtml) {
          el.innerHTML = restoreHtml;
        } else {
          el.textContent = targetWord;
        }
      }
    }, 40);
  }

  const scrambleEls = Array.from(document.querySelectorAll("[data-scramble]"));

  scrambleEls.forEach((el) => {
    el.dataset.scrambleText = el.textContent.replace(/\s+/g, " ").trim();
    if (el.children.length > 0) {
      el.dataset.scrambleHtml = el.innerHTML;
    }
  });

  function triggerScramble(el) {
    if (el.dataset.scrambled === "true") return;
    el.dataset.scrambled = "true";
    const target = el.dataset.scrambleText || el.textContent.replace(/\s+/g, " ").trim();
    const restoreHtml = el.dataset.scrambleHtml || null;
    const delay = parseInt(el.dataset.scrambleDelay || "0", 10);
    setTimeout(
      () => scrambleReveal(el, target, getScrambleDuration(target), restoreHtml),
      delay
    );
  }

  const autoScrambleEls = scrambleEls.filter((el) => !el.hasAttribute("data-scramble-manual"));

  if (autoScrambleEls.length > 0) {
    if ("IntersectionObserver" in window) {
      const scrambleObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerScramble(entry.target);
              scrambleObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );

      autoScrambleEls.forEach((el) => scrambleObserver.observe(el));
    } else {
      autoScrambleEls.forEach((el) => triggerScramble(el));
    }
  }

  /* =========================================================
     4. SCROLL CHOREOGRAPHY (GABUNG -> PECAH -> KE BAWAH)
     ========================================================= */
  const helloWord = document.getElementById("helloWord");
  const projectStage = document.getElementById("project-stage");
  const peachBgLayer = document.getElementById("peachBgLayer");
  const projectBgText = document.getElementById("projectBgText");
  const projectBgTextFront = document.getElementById("projectBgTextFront");
  const extraBgRows = document.querySelectorAll(".bg-text-row--extra");
  const stageFlowEntry = document.getElementById("stageFlowEntry");
  const cardDesign = document.getElementById("cardDesign");
  const cardProgramming = document.getElementById("cardProgramming");
  const cardAI = document.getElementById("cardAI");
  const zoomInfoDesign = document.getElementById("zoomInfoDesign");

  const skillsFlow = document.getElementById("skills-flow");
  const flowLinePath = document.getElementById("flowLinePath");
  const flowSplitLeft = document.getElementById("flowSplitLeft");
  const flowSplitRight = document.getElementById("flowSplitRight");

  let pathLength = 0;
  let splitLeftLen = 0;
  let splitRightLen = 0;

  if (flowLinePath) {
    pathLength = flowLinePath.getTotalLength();
    flowLinePath.style.strokeDasharray = `${pathLength}`;
    flowLinePath.style.strokeDashoffset = `${pathLength}`;
  }
  if (flowSplitLeft) {
    splitLeftLen = flowSplitLeft.getTotalLength();
    flowSplitLeft.style.strokeDasharray = `${splitLeftLen}`;
    flowSplitLeft.style.strokeDashoffset = `${splitLeftLen}`;
  }
  if (flowSplitRight) {
    splitRightLen = flowSplitRight.getTotalLength();
    flowSplitRight.style.strokeDasharray = `${splitRightLen}`;
    flowSplitRight.style.strokeDashoffset = `${splitRightLen}`;
  }

  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }

  function lerp(start, end, t) {
    return start + (end - start) * t;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function updateProjectStage() {
    if (!projectStage || window.innerWidth <= 900) return;

    const rect = projectStage.getBoundingClientRect();
    const totalScrollable = projectStage.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return;

    const progress = clamp(-rect.top / totalScrollable, 0, 1);

    const splitT = easeInOutCubic(clamp(progress / 0.44, 0, 1));
    const mergeT = easeInOutCubic(clamp((progress - 0.44) / 0.56, 0, 1));

    const extraOpacity = clamp((1 - splitT) * (1 - mergeT), 0, 1);
    extraBgRows.forEach((row, idx) => {
      row.style.opacity = extraOpacity;
      row.style.transform = `translateY(${splitT * (idx + 1) * 14}px)`;
    });

    const stageFadeOut = clamp(1 - mergeT * 1.35, 0, 1);
    if (projectBgText) {
      projectBgText.style.opacity = stageFadeOut;
    }
    if (projectBgTextFront) {
      projectBgTextFront.style.opacity = clamp(1 - splitT * 1.1, 0, 1);
    }
    if (peachBgLayer) {
      peachBgLayer.style.opacity = clamp(1 - mergeT * 1.25, 0, 1);
    }

    if (stageFlowEntry) {
      stageFlowEntry.style.opacity = clamp((mergeT - 0.35) / 0.65, 0, 1);
    }

    const targetLeftOffset = Math.max(-30, -(window.innerWidth * 0.02));

    const designX = lerp(lerp(220, -24, splitT), targetLeftOffset, mergeT);
    const designY = lerp(lerp(18, 0, splitT), 0, mergeT);
    const designRot = lerp(lerp(-8, 0, splitT), 0, mergeT);
    const designScale = lerp(lerp(1.03, 1, splitT), 1.08, mergeT);
    cardDesign.style.transform = `translate3d(${designX}px, ${designY}px, 0) rotate(${designRot}deg) scale(${designScale})`;

    const progX = lerp(lerp(12, 0, splitT), -260 + targetLeftOffset, mergeT);
    const progY = lerp(lerp(-8, 0, splitT), 0, mergeT);
    const progRot = lerp(lerp(3, 0, splitT), 0, mergeT);
    const progScale = lerp(1, 0.72, mergeT);
    cardProgramming.style.transform = `translate3d(${progX}px, ${progY}px, 0) rotate(${progRot}deg) scale(${progScale})`;
    cardProgramming.style.opacity = clamp(1 - mergeT * 1.2, 0, 1);

    const aiX = lerp(lerp(-205, 24, splitT), -520 + targetLeftOffset, mergeT);
    const aiY = lerp(lerp(-22, 0, splitT), 0, mergeT);
    const aiRot = lerp(lerp(14, 0, splitT), 0, mergeT);
    const aiScale = lerp(1, 0.68, mergeT);
    cardAI.style.transform = `translate3d(${aiX}px, ${aiY}px, 0) rotate(${aiRot}deg) scale(${aiScale})`;
    cardAI.style.opacity = clamp(1 - mergeT * 1.25, 0, 1);

    if (zoomInfoDesign) {
      const infoT = clamp((mergeT - 0.35) / 0.65, 0, 1);
      zoomInfoDesign.style.opacity = infoT;
      zoomInfoDesign.style.transform = `translateY(${(1 - infoT) * 24}px)`;

      if (infoT > 0.05) {
        zoomInfoDesign.querySelectorAll("[data-scramble-manual]").forEach(triggerScramble);
      }
    }
  }

  function updateFlowLine() {
    if (!skillsFlow || !flowLinePath || pathLength === 0) return;

    const rect = skillsFlow.getBoundingClientRect();
    const viewH = window.innerHeight;
    const totalTravel = skillsFlow.offsetHeight + viewH * 0.1;
    const scrolled = viewH * 0.78 - rect.top;
    const progress = clamp(scrolled / totalTravel, 0, 1);

    const mainProgress = clamp(progress / 0.86, 0, 1);
    flowLinePath.style.strokeDashoffset = `${pathLength * (1 - mainProgress)}`;

    const splitProgress = clamp((progress - 0.8) / 0.2, 0, 1);
    if (flowSplitLeft && splitLeftLen > 0) {
      flowSplitLeft.style.strokeDashoffset = `${splitLeftLen * (1 - splitProgress)}`;
    }
    if (flowSplitRight && splitRightLen > 0) {
      flowSplitRight.style.strokeDashoffset = `${splitRightLen * (1 - splitProgress)}`;
    }
  }

  function updateHelloParallax() {
    if (!helloWord) return;
    const rect = helloWord.getBoundingClientRect();
    const viewH = window.innerHeight;
    if (rect.top < viewH && rect.bottom > 0) {
      const t = clamp((viewH - rect.top) / (viewH + rect.height), 0, 1);
      helloWord.style.transform = `translateY(${lerp(4, -4, t)}%)`;
    }
  }

  let ticking = false;
  function updateScrollAnimations() {
    ticking = false;
    if (currentPage !== "home") return;
    updateHelloParallax();
    updateProjectStage();
    updateFlowLine();
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollAnimations);
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    requestAnimationFrame(updateScrollAnimations);
  });

  updateScrollAnimations();

  /* Observer khusus Mobile Scroll Reveal (<= 900px) */
  if (window.innerWidth <= 900) {
    const mobileCards = document.querySelectorAll(".stage-card, .project-stage__zoom-info");
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, { threshold: 0.15 });

    mobileCards.forEach((card) => cardObserver.observe(card));
  }

  /* =========================================================
     5. ORANGE CURSOR AURA / GLOW
     ========================================================= */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.innerWidth > 900) {
    let mouseX = -300;
    let mouseY = -300;
    let glowX = -300;
    let glowY = -300;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateGlow() {
      glowX += (mouseX - glowX) * 0.15;
      glowY += (mouseY - glowY) * 0.15;
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
      requestAnimationFrame(animateGlow);
    }
    animateGlow();

    document.addEventListener("mouseenter", () => {
      cursorGlow.style.opacity = "1";
    });
    document.addEventListener("mouseleave", () => {
      cursorGlow.style.opacity = "0";
    });
  }

  /* =========================================================
     6. EMAIL "DYNAMIC ISLAND" BUTTON
     ========================================================= */
  const emailIsland = document.getElementById("emailIsland");
  const emailIslandBtn = document.getElementById("emailIslandBtn");
  const emailIslandCollapsed = document.getElementById("emailIslandCollapsed");
  const emailIslandExpanded = document.getElementById("emailIslandExpanded");
  const emailIslandAddress = document.getElementById("emailIslandAddress");
  const emailIslandCopyBtn = document.getElementById("emailIslandCopyBtn");
  const emailIslandCopyLabel = document.getElementById("emailIslandCopyLabel");
  const emailIslandCopyIcon = document.getElementById("emailIslandCopyIcon");
  const emailIslandCloseBtn = document.getElementById("emailIslandCloseBtn");

  const COPY_ICON_DEFAULT =
    '<path d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />';
  const COPY_ICON_CHECK =
    '<path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />';

  let isEmailIslandOpen = false;

  function openEmailIsland() {
    if (isEmailIslandOpen || !emailIsland) return;
    isEmailIslandOpen = true;
    emailIsland.classList.add("is-open");
    emailIslandBtn.setAttribute("aria-expanded", "true");
    emailIslandCollapsed.hidden = true;
    emailIslandExpanded.hidden = false;
  }

  function closeEmailIsland() {
    if (!isEmailIslandOpen || !emailIsland) return;
    isEmailIslandOpen = false;
    emailIsland.classList.remove("is-open");
    emailIslandBtn.setAttribute("aria-expanded", "false");
    emailIslandExpanded.hidden = true;
    emailIslandCollapsed.hidden = false;
  }

  function fallbackCopyEmail(text, onSuccess) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (err) {
      console.error("Gagal menyalin email:", err);
    }
    document.body.removeChild(ta);
  }

  function copyEmailToClipboard() {
    const email = emailIslandAddress ? emailIslandAddress.textContent.trim() : "muha.ibnu.abbas@gmail.com";
    if (!email) return;

    const handleCopied = () => {
      if (emailIslandCopyLabel) emailIslandCopyLabel.textContent = "Tersalin!";
      if (emailIslandCopyIcon) emailIslandCopyIcon.innerHTML = COPY_ICON_CHECK;
      emailIslandCopyBtn?.classList.add("is-copied");

      setTimeout(() => {
        if (emailIslandCopyLabel) emailIslandCopyLabel.textContent = "Salin";
        if (emailIslandCopyIcon) emailIslandCopyIcon.innerHTML = COPY_ICON_DEFAULT;
        emailIslandCopyBtn?.classList.remove("is-copied");
      }, 2000);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(handleCopied).catch(() => {
        fallbackCopyEmail(email, handleCopied);
      });
    } else {
      fallbackCopyEmail(email, handleCopied);
    }
  }

  if (emailIslandBtn) {
    emailIslandBtn.addEventListener("click", () => {
      if (!isEmailIslandOpen) {
        openEmailIsland();
      }
    });
  }

  emailIslandCopyBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    copyEmailToClipboard();
  });
  emailIslandCopyBtn?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      copyEmailToClipboard();
    }
  });

  emailIslandCloseBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeEmailIsland();
  });
  emailIslandCloseBtn?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      closeEmailIsland();
    }
  });

  document.addEventListener("click", (e) => {
    if (isEmailIslandOpen && emailIsland && !emailIsland.contains(e.target)) {
      closeEmailIsland();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isEmailIslandOpen) {
      closeEmailIsland();
    }
  });
});
