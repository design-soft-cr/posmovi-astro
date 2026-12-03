document.addEventListener("DOMContentLoaded", function () {
  function initializePosmoviNavbar() {
    const header = document.getElementById("posmovi-header");
    const hamburgerBtn = document.getElementById("posmovi-hamburger-btn");
    const mobileMenu = document.getElementById("posmovi-mobile-menu");
    if (!header || !hamburgerBtn || !mobileMenu) return;

    const mobileNavLinks = mobileMenu.querySelectorAll(".page-scroll");
    const desktopNavLinks = document.querySelectorAll(
      ".posmovi-main-menu .page-scroll"
    );
    const submenuToggles = document.querySelectorAll(".has-submenu-mobile > a");
    const bodyEl = document.body;
    let scrollPosition = 0;

    const closeMenu = () => {
      bodyEl.classList.remove("posmovi-no-scroll");
      bodyEl.style.removeProperty("top");
      window.scrollTo(0, scrollPosition);
      hamburgerBtn.classList.remove("open");
      mobileMenu.classList.remove("open");
    };

    const openMenu = () => {
      scrollPosition = window.pageYOffset;
      bodyEl.style.top = `-${scrollPosition}px`;
      bodyEl.classList.add("posmovi-no-scroll");
      hamburgerBtn.classList.add("open");
      mobileMenu.classList.add("open");
    };

    hamburgerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (hamburgerBtn.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    submenuToggles.forEach((toggle) => {
      toggle.addEventListener("click", (e) => {
        e.preventDefault();
        toggle.parentElement.classList.toggle("open");
      });
    });

    const allNavLinks = [
      ...desktopNavLinks,
      ...mobileNavLinks,
      document.querySelector(".posmovi-logo-link"),
    ];
    allNavLinks.forEach((link) => {
      if (!link) return;
      link.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId.startsWith("#")) {
          e.preventDefault();
          if (targetId === "#home") {
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            });
          } else {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
              const headerOffset = header.offsetHeight;
              const elementPosition = targetElement.getBoundingClientRect().top;
              const offsetPosition =
                elementPosition + window.pageYOffset - headerOffset;
              window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
              });
            }
          }
        }
      });
    });

    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }
  function initializeTooltips() {
    const helpIcons = document.querySelectorAll(".help-icon");
    if (helpIcons.length === 0) return;

    let tooltipEl = document.querySelector(".custom-tooltip");
    if (!tooltipEl) {
      tooltipEl = document.createElement("div");
      tooltipEl.classList.add("custom-tooltip");
      document.body.appendChild(tooltipEl);
    }

    const showTooltip = (e) => {
      const currentIcon = e.currentTarget;
      const tooltipText = currentIcon.getAttribute("data-tooltip-text");
      tooltipEl.textContent = tooltipText;

      tooltipEl.style.display = "block";

      const iconRect = currentIcon.getBoundingClientRect();

      let left =
        iconRect.left +
        window.scrollX +
        iconRect.width / 2 -
        tooltipEl.offsetWidth / 2;
      let top = iconRect.top + window.scrollY - tooltipEl.offsetHeight - 10;

      if (left < 10) left = 10;
      if (
        left + tooltipEl.offsetWidth >
        document.documentElement.clientWidth - 10
      ) {
        left =
          document.documentElement.clientWidth - tooltipEl.offsetWidth - 10;
      }

      if (top < window.scrollY + 10) {
        top = iconRect.bottom + window.scrollY + 10;
        let afterEl = tooltipEl.style.getPropertyValue(
          "--tooltip-arrow-transform"
        );
        if (afterEl !== "rotate(180deg)") {
          tooltipEl.style.setProperty(
            "--tooltip-arrow-transform",
            "rotate(180deg)"
          );
          tooltipEl.style.setProperty("--tooltip-arrow-top", "-6px");
        }
      } else {
        let afterEl = tooltipEl.style.getPropertyValue(
          "--tooltip-arrow-transform"
        );
        if (afterEl !== "rotate(0deg)") {
          tooltipEl.style.setProperty(
            "--tooltip-arrow-transform",
            "rotate(0deg)"
          );
          tooltipEl.style.setProperty("--tooltip-arrow-top", "100%");
        }
      }

      tooltipEl.style.left = `${left}px`;
      tooltipEl.style.top = `${top}px`;

      tooltipEl.classList.add("visible");
    };

    const hideTooltip = () => {
      tooltipEl.classList.remove("visible");
    };

    helpIcons.forEach((icon) => {
      icon.addEventListener("mouseenter", showTooltip);
      icon.addEventListener("mouseleave", hideTooltip);
      icon.addEventListener("click", (e) => {
        e.preventDefault();
        showTooltip(e);
      });
    });

    window.addEventListener("scroll", hideTooltip, { passive: true });
    window.addEventListener("resize", hideTooltip);
  }

  function initializeRotatingTexts() {
    const dynamicWordEl = document.getElementById("dynamic-word");
    const words = [
      "Negocio",
      "Tienda",
      "Comercio",
      "Supermercado",
      "Boutique",
      "Outlet",
      "Tienda Deportiva",
      "Emprendimiento",
      "Tienda de Tecnología",
      "Tienda de Electrónica",
      "Zapatería",
    ];
    if (dynamicWordEl) {
      let wordIndex = 0;
      setInterval(() => {
        dynamicWordEl.style.opacity = 0;
        setTimeout(() => {
          wordIndex = (wordIndex + 1) % words.length;
          dynamicWordEl.textContent = words[wordIndex];
          dynamicWordEl.style.opacity = 1;
        }, 500);
      }, 3000);
    }

    const messageData = {
      "step-1-info-text": [
        "Nuestros clientes organizan su inventario y facturación desde el primer día.",
        "Toman control total de sus ventas y stock en tiempo real.",
        "Simplifican la gestión de su negocio con nuestra plataforma intuitiva.",
        "Acceden a reportes de ventas detallados para tomar decisiones inteligentes.",
        "Agilizan el proceso de cobro y mejoran la experiencia de sus clientes.",
      ],
      "step-2-info-text": [
        "Nuestros clientes configuran impuestos y monedas para operar sin fronteras.",
        "Adaptan el sistema a las regulaciones fiscales de cualquier país.",
        "Expanden su mercado con facilidad gracias a la multi-moneda.",
        "Cumplen con la normativa local de facturación electrónica sin complicaciones.",
        "Gestionan su negocio globalmente desde una única plataforma.",
      ],
      "step-3-info-text": [
        "Nuestros clientes gestionan usuarios y permisos para un control total.",
        "Asignan roles y accesos para proteger la información sensible.",
        "Aumentan la seguridad y eficiencia de su equipo de trabajo.",
        "Monitorean la actividad de los cajeros para una auditoría completa.",
        "Crean perfiles de usuario personalizados según las necesidades del puesto.",
      ],
    };

    for (const id in messageData) {
      const el = document.getElementById(id);
      if (el) {
        let currentIndex = Math.floor(Math.random() * messageData[id].length);
        el.textContent = messageData[id][currentIndex];

        setInterval(() => {
          el.style.opacity = 0;
          setTimeout(() => {
            currentIndex = (currentIndex + 1) % messageData[id].length;
            el.textContent = messageData[id][currentIndex];
            el.style.opacity = 1;
          }, 500);
        }, 5000);
      }
    }
  }

  function initializeMultiStepForm() {
    const nextButtons = document.querySelectorAll(".btn-next");
    const prevButtons = document.querySelectorAll(".btn-prev");
    const stepperItems = document.querySelectorAll(".stepper-item");
    const formSteps = document.querySelectorAll(".form-step");
    const stepperProgress = document.querySelector(".stepper-progress");

    function updateProgress(stepNumber) {
      const progressPercentage =
        ((stepNumber - 1) / (stepperItems.length - 1)) * 100;
      if (stepperProgress) {
        stepperProgress.style.width = `${progressPercentage}%`;
      }
    }

    function navigateToStep(stepNumber) {
      formSteps.forEach((step) => (step.style.display = "none"));
      const targetStep = document.getElementById(`step-${stepNumber}`);
      if (targetStep) {
        targetStep.style.display = "block";
      }
      stepperItems.forEach((item, index) => {
        const currentStepNumber = index + 1;
        item.classList.remove("active", "completed", "navigable");
        if (currentStepNumber < stepNumber) {
          item.classList.add("completed", "navigable");
        } else if (currentStepNumber === stepNumber) {
          item.classList.add("active");
        }
      });
      updateProgress(stepNumber);
    }

    function validateCurrentStep(currentStep) {
      // El proyecto usa validación custom en presale_register.js (sin popups del navegador).
      const stepId = currentStep && currentStep.id;

      if (stepId === "step-1" && typeof window.validate_company_info === "function") {
        return window.validate_company_info();
      }

      if (stepId === "step-2" && typeof window.validate_company_location === "function") {
        return window.validate_company_location();
      }

      if (stepId === "step-3" && typeof window.validate_user_info === "function") {
        return window.validate_user_info(true);
      }

      return true;
    }

    nextButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const currentStep = button.closest(".form-step");
        if (currentStep && validateCurrentStep(currentStep)) {
          const targetStepId = button.id.replace("activate-step-", "");
          if (targetStepId === "4") {
            console.log("Validation of final step correct. Ready to send.");
          } else {
            const targetStepNumber = parseInt(targetStepId, 10);
            if (!isNaN(targetStepNumber)) {
              navigateToStep(targetStepNumber);
            }
          }
        }
      });
    });

    prevButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const targetStepNumber = parseInt(button.dataset.target, 10);
        if (!isNaN(targetStepNumber)) {
          navigateToStep(targetStepNumber);
        }
      });
    });

    stepperItems.forEach((item) => {
      item.addEventListener("click", () => {
        if (item.classList.contains("navigable")) {
          const stepNumber = parseInt(item.dataset.step, 10);
          navigateToStep(stepNumber);
        }
      });
    });

    navigateToStep(1);
  }
  function initializePosmoviModulesCarousel() {
    let posmoviCarouselCurrentX = 0;
    let posmoviCarouselHalfWidth = 0;
    let posmoviCarouselAnimationFrameId = null;
    let posmoviCarouselScrollTimeout = null;
    const posmoviCarouselAutoScrollSpeed = 0.4;

    function posmoviCarouselAutoScroll() {
      const track = document.getElementById("posmovi-modules-carousel-track");
      if (!track) return;
      posmoviCarouselCurrentX -= posmoviCarouselAutoScrollSpeed;
      if (posmoviCarouselCurrentX <= -posmoviCarouselHalfWidth) {
        posmoviCarouselCurrentX += posmoviCarouselHalfWidth;
      }
      track.style.transform = `translateX(${posmoviCarouselCurrentX}px)`;
      posmoviCarouselAnimationFrameId = requestAnimationFrame(
        posmoviCarouselAutoScroll
      );
    }

    function posmoviCarouselStartAutoScroll() {
      if (posmoviCarouselAnimationFrameId)
        cancelAnimationFrame(posmoviCarouselAnimationFrameId);
      posmoviCarouselAnimationFrameId = requestAnimationFrame(
        posmoviCarouselAutoScroll
      );
    }

    function posmoviCarouselStopAutoScroll() {
      if (posmoviCarouselAnimationFrameId)
        cancelAnimationFrame(posmoviCarouselAnimationFrameId);
    }

    function posmoviCarouselHandleWheel(event) {
      const track = document.getElementById("posmovi-modules-carousel-track");
      if (!track) return;
      event.preventDefault();
      posmoviCarouselStopAutoScroll();
      posmoviCarouselCurrentX -= event.deltaY;
      if (posmoviCarouselCurrentX > 0) {
        posmoviCarouselCurrentX -= posmoviCarouselHalfWidth;
      } else if (posmoviCarouselCurrentX <= -posmoviCarouselHalfWidth) {
        posmoviCarouselCurrentX += posmoviCarouselHalfWidth;
      }
      track.style.transform = `translateX(${posmoviCarouselCurrentX}px)`;
      clearTimeout(posmoviCarouselScrollTimeout);
      posmoviCarouselScrollTimeout = setTimeout(
        posmoviCarouselStartAutoScroll,
        2000
      );
    }

    const posmoviModulesData = [
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULOIAposmovi.jpg",
        title: "Módulo IA",
        description:
          '<span class="posmovi-modules-highlight">Inteligencia artificial</span> para <span class="posmovi-modules-highlight">optimizar operaciones</span> y mejorar la <span class="posmovi-modules-highlight">experiencia del cliente</span>.',
      },
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULO-CONTA-posmovi.jpg",
        title: "Módulo Contabilidad",
        description:
          '<span class="posmovi-modules-highlight">Gestión contable</span> completa con <span class="posmovi-modules-highlight">reportes automáticos</span> y <span class="posmovi-modules-highlight">análisis financiero</span> en tiempo real.',
      },
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULO-FIDELIDAD-posmovi.jpg",
        title: "Módulo Fidelidad",
        description:
          '<span class="posmovi-modules-highlight">Sistema de lealtad</span> para clientes con <span class="posmovi-modules-highlight">recompensas personalizadas</span> y <span class="posmovi-modules-highlight">seguimiento automático</span>.',
      },
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULO-RRHH-posmovi.jpg",
        title: "Módulo RRHH",
        description:
          'Gestión integral de <span class="posmovi-modules-highlight">recursos humanos</span>, <span class="posmovi-modules-highlight">control de horarios</span> y <span class="posmovi-modules-highlight">evaluación de desempeño</span>.',
      },
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULO-TIENDA-posmovi.jpg",
        title: "Módulo Tienda",
        description:
          '<span class="posmovi-modules-highlight">Plataforma e-commerce</span> integrada para <span class="posmovi-modules-highlight">delivery</span> y <span class="posmovi-modules-highlight">órdenes online</span> con gestión de inventario.',
      },
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULO-RUTEO-posmovi.jpg",
        title: "Sistema de Ruteo",
        description:
          '<span class="posmovi-modules-highlight">Optimización de rutas</span> de delivery con <span class="posmovi-modules-highlight">seguimiento en tiempo real</span> y <span class="posmovi-modules-highlight">gestión de flotas</span>.',
      },
      {
        image:
          "https://posmovi.com/wp-content/uploads/2025/08/MODULO-SUBSIDIOS-posmovi.jpg",
        title: "Gestión de Subsidios",
        description:
          '<span class="posmovi-modules-highlight">Administración automática</span> de subsidios y <span class="posmovi-modules-highlight">beneficios laborales</span> con <span class="posmovi-modules-highlight">reportes detallados</span>.',
      },
    ];

    const track = document.getElementById("posmovi-modules-carousel-track");
    if (track) {
      track.innerHTML = "";
      const duplicatedModules = [...posmoviModulesData, ...posmoviModulesData];
      duplicatedModules.forEach((module, index) => {
        const slide = document.createElement("div");
        slide.className = "posmovi-modules-carousel-slide";
        slide.innerHTML = `
                <img src="${module.image}" alt="${module.title}" class="posmovi-modules-slide-image" loading="lazy">
                <div class="posmovi-modules-slide-content">
                    <h3 class="posmovi-modules-slide-title">${module.title}</h3>
                    <p class="posmovi-modules-slide-description">${module.description}</p>
                </div>`;
        track.appendChild(slide);
      });

      setTimeout(() => {
        posmoviCarouselHalfWidth = track.scrollWidth / 2;
        track.addEventListener("wheel", posmoviCarouselHandleWheel, {
          passive: false,
        });
        track.addEventListener("mouseover", posmoviCarouselStopAutoScroll);
        track.addEventListener("mouseout", posmoviCarouselStartAutoScroll);
        posmoviCarouselStartAutoScroll();
      }, 500);
    }
  }
  function initializeFacturacionMovilSection() {
    const showMobileBtn = document.getElementById("showMobileBtn");
    const showTabletBtn = document.getElementById("showTabletBtn");
    const mobileView = document.getElementById("mobileViewWrapper");
    const tabletView = document.getElementById("tabletViewWrapper");
    const videoMobile = document.getElementById("facturacionVideoMobile");
    const videoTablet = document.getElementById("facturacionVideoTablet");
    const videos = [videoMobile, videoTablet];
    let activeVideo = videoMobile;

    function applyVideoAspect(video) {
      const ipadBox = document.querySelector(".ipadBox");
      if (!ipadBox || !video) return;

      const update = () => {
        if (!video.videoWidth || !video.videoHeight) return;
        const videoRatio = video.videoHeight / video.videoWidth;
        const boxHFactor = videoRatio * (0.94 / 0.92);
        const clampedFactor = Math.max(0.55, Math.min(boxHFactor, 1.85));
        ipadBox.style.setProperty("--boxHFactor", String(clampedFactor));
      };
      if (video.readyState >= 1) {
        update();
      } else {
        video.addEventListener("loadedmetadata", update, { once: true });
      }
    }
    applyVideoAspect(videoTablet);

    function switchView(viewToShow) {
      const videoToPlay = viewToShow === mobileView ? videoMobile : videoTablet;
      const videoToPause =
        viewToShow === mobileView ? videoTablet : videoMobile;

      if (videoToPause) videoToPause.pause();

      if (mobileView) mobileView.classList.remove("active");
      if (tabletView) tabletView.classList.remove("active");
      if (viewToShow) viewToShow.classList.add("active");

      if (showMobileBtn) showMobileBtn.classList.remove("active");
      if (showTabletBtn) showTabletBtn.classList.remove("active");

      if (viewToShow === mobileView && showMobileBtn) {
        showMobileBtn.classList.add("active");
      } else if (showTabletBtn) {
        showTabletBtn.classList.add("active");
      }

      activeVideo = videoToPlay;
      playActiveVideoIfVisible();
    }

    if (showMobileBtn)
      showMobileBtn.addEventListener("click", () => switchView(mobileView));
    if (showTabletBtn)
      showTabletBtn.addEventListener("click", () => switchView(tabletView));
    if (videoMobile)
      videoMobile.addEventListener("ended", () => {
        if (showTabletBtn) showTabletBtn.click();
      });
    if (videoTablet)
      videoTablet.addEventListener("ended", () => {
        if (showMobileBtn) showMobileBtn.click();
      });

    let isVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
          playActiveVideoIfVisible();
        });
      },
      { threshold: 0.5 }
    );

    function playActiveVideoIfVisible() {
      if (isVisible && activeVideo) {
        activeVideo.play().catch(() => {});
      } else {
        videos.forEach((v) => {
          if (v) v.pause();
        });
      }
    }

    const section = document.querySelector(".facturacion-movil-section");
    if (section) {
      observer.observe(section);
    }
  }
  function initializeRuteoSection() {
    const videoContainer = document.querySelector(".ruteo-ipadBox");
    const video = document.getElementById("ruteoVideo");
    const section = document.querySelector(".posmovi-ruteo-section");

    if (!videoContainer || !video || !section) {
      return;
    }

    const applyVideoAspect = () => {
      if (video.videoWidth === 0) return;
      const videoRatio = video.videoHeight / video.videoWidth;
      const boxHFactor = videoRatio * (0.95 / 0.936);
      const clampedFactor = Math.max(0.55, Math.min(boxHFactor, 1.85));
      section.style.setProperty("--boxHFactor-ruteo", String(clampedFactor));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!video.src) {
              video.addEventListener("loadedmetadata", applyVideoAspect, {
                once: true,
              });
              video.src = video.dataset.src;
            }
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(videoContainer);

    if (video.readyState >= 2) {
      applyVideoAspect();
    }
  }
  function initializePosmoviOfflineSection() {
    const offlineSection = document.querySelector(".posmovi-offline-section");
    const video = document.getElementById("offlinePhoneVideo");

    if (!offlineSection || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (video.dataset.src && !video.src) {
              video.src = video.dataset.src;
            }
            video
              .play()
              .catch((error) => console.log("Video play failed:", error));
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(offlineSection);
  }
  function initEcommerceCarousel() {
    const carousel = document.querySelector(".purchase-flow-carousel");
    if (!carousel) return;
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(track.children);
    const nextButton = carousel.querySelector(".carousel-button.next");
    const prevButton = carousel.querySelector(".carousel-button.prev");
    if (!track || slides.length === 0 || !nextButton || !prevButton) return;
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);
    track.appendChild(firstClone);
    track.insertBefore(lastClone, slides[0]);
    const allSlides = Array.from(track.children);
    let currentIndex = 1;
    let isTransitioning = false;
    let autoPlayInterval;
    function setSlidePosition() {
      const slideWidth = slides[0].getBoundingClientRect().width;
      track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
    }
    setSlidePosition();
    function moveToSlide(index) {
      if (isTransitioning) return;
      isTransitioning = true;
      const slideWidth = slides[0].getBoundingClientRect().width;
      track.style.transition = "transform 0.5s ease-in-out";
      currentIndex = index;
      track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
    }
    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(() => {
        moveToSlide(currentIndex + 1);
      }, 4000);
    }
    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }
    track.addEventListener("transitionend", () => {
      isTransitioning = false;
      const slideWidth = slides[0].getBoundingClientRect().width;
      if (currentIndex === 0) {
        track.style.transition = "none";
        currentIndex = allSlides.length - 2;
        track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
      }
      if (currentIndex >= allSlides.length - 1) {
        track.style.transition = "none";
        currentIndex = 1;
        track.style.transform = `translateX(-${slideWidth * currentIndex}px)`;
      }
    });
    nextButton.addEventListener("click", () => moveToSlide(currentIndex + 1));
    prevButton.addEventListener("click", () => moveToSlide(currentIndex - 1));
    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);
    window.addEventListener("resize", setSlidePosition);
    startAutoPlay();
  }
  function initializeFaqSection() {
    if (typeof particlesJS !== "undefined") {
      particlesJS("particles-faq", {
        particles: {
          number: { value: 80, density: { enable: true, value_area: 800 } },
          color: { value: "#38bdf8" },
          shape: { type: "circle" },
          opacity: {
            value: 0.5,
            random: false,
            anim: { enable: false },
          },
          size: {
            value: 3,
            random: true,
            anim: { enable: false },
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: "#38bdf8",
            opacity: 0.4,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out",
            bounce: false,
          },
        },
        interactivity: {
          detect_on: "canvas",
          events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: {
              distance: 140,
              line_linked: {
                opacity: 1,
              },
            },
          },
        },
        retina_detect: true,
      });
    }

    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");
      question.addEventListener("click", () => {
        const isActive = item.classList.contains("active");
        faqItems.forEach((otherItem) => otherItem.classList.remove("active"));
        if (!isActive) {
          item.classList.add("active");
        }
      });
    });
  }
  function initializePosmoviFooter() {
    const backToTopButton = document.getElementById("posmovi-back-to-top");

    if (backToTopButton) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
          backToTopButton.classList.add("visible");
        } else {
          backToTopButton.classList.remove("visible");
        }
      });

      backToTopButton.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    }
  }
  initializePosmoviNavbar();
  initializeTooltips();
  initializeRotatingTexts();
  initializeMultiStepForm();
  initializePosmoviModulesCarousel();
  initializeFacturacionMovilSection();
  initializeRuteoSection();
  initializePosmoviOfflineSection();
  initEcommerceCarousel();
  initializeFaqSection();
  initializePosmoviFooter();
});
