gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  /* ========================================
     HAMBURGER MENU
  ======================================== */
  const header = document.querySelector(".header");
  const menuButton = document.querySelector(".header__menu");
  const navLinks = document.querySelectorAll(".header__nav-list a");

  if (menuButton && header) {
    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", () => {
      const isOpen = header.classList.toggle("is-menu-open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "メニューを閉じる" : "メニューを開く"
      );

      document.body.classList.toggle("is-menu-open", isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        header.classList.remove("is-menu-open");
        document.body.classList.remove("is-menu-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "メニューを開く");
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100) {
        header.classList.remove("is-menu-open");
        document.body.classList.remove("is-menu-open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "メニューを開く");
      }
    });
  }

  /* ========================================
     FV → PHILOSOPHY
  ======================================== */
  const transition = document.querySelector(".fv-transition");
  const fv = document.querySelector(".fv");
  const movie = document.querySelector(".fv__movie");
  const overlay = document.querySelector(".fv__overlay");
  const inner = document.querySelector(".fv__inner");
  const title = document.querySelector(".fv__title");
  const en = document.querySelector(".fv__en");
  const scroll = document.querySelector(".fv__scroll");
  const cover = document.querySelector(".fv__color-cover");
  const video = document.querySelector(".fv__video");
  const philosophy = document.querySelector(".philosophy");

  if (!transition || !fv || !title || !philosophy) return;

  /* ========================================
     VIDEO
  ======================================== */
  if (video) {
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.play().catch(() => {});
  }

  /* エンジ色カバーは使用しない */
  if (cover) {
    gsap.set(cover, {
      display: "none"
    });
  }

  const mm = gsap.matchMedia();

  /* ========================================
     TRANSITION FUNCTION
  ======================================== */
  const createTransition = ({
    headerHeight,
    scrollDistance,
    titleScale,
    scrub
  }) => {
    /* ----------------------------------------
       INITIAL STATE
    ---------------------------------------- */
    gsap.set(title, {
      xPercent: -50,
      yPercent: -50,
      scale: 1,
      opacity: 1,
      force3D: true
    });

    gsap.set(philosophy, {
      opacity: 0,
      y: 20,
      pointerEvents: "none",
      force3D: true
    });

    if (movie) {
      gsap.set(movie, {
        opacity: 1
      });
    }

    if (overlay) {
      gsap.set(overlay, {
        opacity: 1
      });
    }

    if (inner) {
      gsap.set(inner, {
        opacity: 1
      });
    }

    if (en) {
      gsap.set(en, {
        opacity: 1
      });
    }

    if (scroll) {
      gsap.set(scroll, {
        opacity: 1
      });
    }

    /* ----------------------------------------
       TIMELINE
    ---------------------------------------- */
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: transition,
        start: `top ${headerHeight}px`,
        end: `+=${scrollDistance}`,
        scrub: scrub,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    /* 01. FVを少し維持 */
    tl.to({}, {
      duration: .04
    });

    /* 02. 英字・SCROLLを消す */
    if (en) {
      tl.to(en, {
        opacity: 0,
        duration: .08,
        ease: "none"
      }, .04);
    }

    if (scroll) {
      tl.to(scroll, {
        opacity: 0,
        duration: .08,
        ease: "none"
      }, .04);
    }

    /* 03. メインタイトル拡大 */
    tl.to(title, {
      scale: titleScale,
      duration: .55,
      ease: "power2.in",
      force3D: true
    }, .04);

    /* 04. 巨大化したタイトルを消す */
    tl.to(title, {
      opacity: 0,
      duration: .08,
      ease: "none"
    }, "-=.04");

    /* 05. 動画を少し薄くする */
    if (movie) {
      tl.to(movie, {
        opacity: .4,
        duration: .14,
        ease: "none"
      }, "-=.06");
    }

    /*
     * 06. PHILOSOPHYを同じ画面上に表示
     *
     * 大きく移動させず、
     * 20px → 0 のごく小さな移動だけ。
     */
    tl.to(philosophy, {
      opacity: 1,
      y: 0,
      duration: .24,
      ease: "power2.out",
      force3D: true
    }, "-=.08");

    /* 07. FV側をさらに薄くする */
    if (movie) {
      tl.to(movie, {
        opacity: 0,
        duration: .18,
        ease: "none"
      }, "-=.08");
    }

    if (inner) {
      tl.to(inner, {
        opacity: 0,
        duration: .14,
        ease: "none"
      }, "<");
    }

    if (overlay) {
      tl.to(overlay, {
        opacity: 0,
        duration: .14,
        ease: "none"
      }, "<");
    }

    /* 08. PHILOSOPHYを完全表示した状態を維持 */
    tl.to({}, {
      duration: .12
    });

    return () => {
      tl.scrollTrigger.kill();
      tl.kill();

      gsap.set(title, {
        clearProps: "opacity,transform"
      });

      gsap.set(philosophy, {
        clearProps: "opacity,transform,pointerEvents"
      });

      if (movie) {
        gsap.set(movie, {
          clearProps: "opacity"
        });
      }

      if (overlay) {
        gsap.set(overlay, {
          clearProps: "opacity"
        });
      }

      if (inner) {
        gsap.set(inner, {
          clearProps: "opacity"
        });
      }

      if (en) {
        gsap.set(en, {
          clearProps: "opacity"
        });
      }

      if (scroll) {
        gsap.set(scroll, {
          clearProps: "opacity"
        });
      }
    };
  };

  /* ========================================
     PC
  ======================================== */
  mm.add("(min-width: 1101px)", () => {
    return createTransition({
      headerHeight: 134,
      scrollDistance: 1500,
      titleScale: 13,
      scrub: .25
    });
  });

  /* ========================================
     TABLET
  ======================================== */
  mm.add("(min-width: 768px) and (max-width: 1100px)", () => {
    return createTransition({
      headerHeight: 100,
      scrollDistance: 1250,
      titleScale: 12,
      scrub: .22
    });
  });

  /* ========================================
     SMARTPHONE
  ======================================== */
  mm.add("(max-width: 767px)", () => {
    return createTransition({
      headerHeight: 70,
      scrollDistance: 1000,
      titleScale: 14,
      scrub: .2
    });
  });

  ScrollTrigger.refresh();
});