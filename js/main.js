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

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      document.body.classList.toggle(
        "is-menu-open",
        isOpen
      );
    });

    navLinks.forEach(link => {
      link.addEventListener("click", () => {
        header.classList.remove("is-menu-open");
        document.body.classList.remove("is-menu-open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100) {
        header.classList.remove("is-menu-open");
        document.body.classList.remove("is-menu-open");

        menuButton.setAttribute(
          "aria-expanded",
          "false"
        );
      }
    });
  }


  /* ========================================
     FIRST VIEW
  ======================================== */
  const fv = document.querySelector(".fv");
  const movie = document.querySelector(".fv__movie");
  const inner = document.querySelector(".fv__inner");
  const title = document.querySelector(".fv__title");
  const en = document.querySelector(".fv__en");
  const scroll = document.querySelector(".fv__scroll");
  const cover = document.querySelector(".fv__color-cover");
  const video = document.querySelector(".fv__video");
  const philosophy = document.querySelector(".philosophy");

  if (!fv || !title || !philosophy) return;


  /* ========================================
     BACKGROUND MOVIE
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
     PC 1101px～
  ======================================== */
  mm.add("(min-width: 1101px)", () => {
    /*
     * CSS：104rem
     * 元サイズ：8rem
     *
     * 8 ÷ 104 = 0.076923...
     *
     * scale 0.076923 → 1
     */
    const startScale = 1 / 13;

    gsap.set(title, {
      xPercent: -50,
      yPercent: -50,
      scale: startScale,
      opacity: 1
    });

    gsap.set(philosophy, {
      opacity: 0,
      y: 70
    });

    if (movie) {
      gsap.set(movie, {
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

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: fv,
        start: "top 134px",
        end: "+=1200",
        scrub: .25,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });


    /* FVをほんの少し見せる */
    tl.to({}, {
      duration: .03
    });


    /* サブタイトルをフェードアウト */
    if (en) {
      tl.to(en, {
        opacity: 0,
        duration: .08,
        ease: "none"
      }, .03);
    }


    /* SCROLLをフェードアウト */
    if (scroll) {
      tl.to(scroll, {
        opacity: 0,
        duration: .08,
        ease: "none"
      }, .03);
    }


    /*
     * メインタイトルを拡大
     *
     * 旧：
     * scale 1 → 13
     *
     * 新：
     * scale 1/13 → 1
     */
    tl.to(title, {
      scale: 1,
      duration: .62,
      ease: "power2.in"
    }, .03);


    /* 巨大化したタイトルを消す */
    tl.to(title, {
      opacity: 0,
      duration: .1,
      ease: "none"
    }, "-=.06");


    /* 動画を少し薄くする */
    if (movie) {
      tl.to(movie, {
        opacity: .35,
        duration: .16,
        ease: "none"
      }, "-=.1");
    }


    /* FV内の要素も薄くする */
    if (inner) {
      tl.to(inner, {
        opacity: .2,
        duration: .14,
        ease: "none"
      }, "<");
    }


    /* PHILOSOPHY */
    tl.to(philosophy, {
      opacity: 1,
      y: 0,
      duration: .22,
      ease: "power2.out"
    }, "-=.1");


    /* 切り替わった状態を少し維持 */
    tl.to({}, {
      duration: .04
    });
  });


  /* ========================================
     TABLET 768px～1100px
  ======================================== */
  mm.add(
    "(min-width: 768px) and (max-width: 1100px)",
    () => {
      /*
       * CSS側を元サイズ×12にしているため
       * 初期scaleは1/12
       */
      const startScale = 1 / 12;

      gsap.set(title, {
        xPercent: -50,
        yPercent: -50,
        scale: startScale,
        opacity: 1
      });

      gsap.set(philosophy, {
        opacity: 0,
        y: 55
      });

      if (movie) {
        gsap.set(movie, {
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

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: fv,
          start: "top 100px",
          end: "+=1000",
          scrub: .22,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });


      tl.to({}, {
        duration: .03
      });


      if (en) {
        tl.to(en, {
          opacity: 0,
          duration: .08,
          ease: "none"
        }, .03);
      }


      if (scroll) {
        tl.to(scroll, {
          opacity: 0,
          duration: .08,
          ease: "none"
        }, .03);
      }


      tl.to(title, {
        scale: 1,
        duration: .62,
        ease: "power2.in"
      }, .03);


      tl.to(title, {
        opacity: 0,
        duration: .1,
        ease: "none"
      }, "-=.06");


      if (movie) {
        tl.to(movie, {
          opacity: .35,
          duration: .15,
          ease: "none"
        }, "-=.1");
      }


      if (inner) {
        tl.to(inner, {
          opacity: .2,
          duration: .14,
          ease: "none"
        }, "<");
      }


      tl.to(philosophy, {
        opacity: 1,
        y: 0,
        duration: .22,
        ease: "power2.out"
      }, "-=.1");


      tl.to({}, {
        duration: .04
      });
    }
  );


  /* ========================================
     SMARTPHONE ～767px
  ======================================== */
  mm.add("(max-width: 767px)", () => {
    /*
     * CSS側を元サイズ×14にしているため
     * 初期scaleは1/14
     */
    const startScale = 1 / 14;

    gsap.set(title, {
      xPercent: -50,
      yPercent: -50,
      scale: startScale,
      opacity: 1
    });

    gsap.set(philosophy, {
      opacity: 0,
      y: 40
    });

    if (movie) {
      gsap.set(movie, {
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

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: fv,
        start: "top 70px",
        end: "+=800",
        scrub: .2,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });


    tl.to({}, {
      duration: .02
    });


    if (en) {
      tl.to(en, {
        opacity: 0,
        duration: .08,
        ease: "none"
      }, .02);
    }


    if (scroll) {
      tl.to(scroll, {
        opacity: 0,
        duration: .08,
        ease: "none"
      }, .02);
    }


    tl.to(title, {
      scale: 1,
      duration: .63,
      ease: "power2.in"
    }, .02);


    tl.to(title, {
      opacity: 0,
      duration: .09,
      ease: "none"
    }, "-=.05");


    if (movie) {
      tl.to(movie, {
        opacity: .3,
        duration: .14,
        ease: "none"
      }, "-=.09");
    }


    if (inner) {
      tl.to(inner, {
        opacity: .15,
        duration: .12,
        ease: "none"
      }, "<");
    }


    tl.to(philosophy, {
      opacity: 1,
      y: 0,
      duration: .2,
      ease: "power2.out"
    }, "-=.09");


    tl.to({}, {
      duration: .03
    });
  });


  ScrollTrigger.refresh();
});
