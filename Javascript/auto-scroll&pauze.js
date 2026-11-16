
/* =================================
   CREATIVE RAVE - SLIDER JAVASCRIPT
================================= */

const featuredTrack = document.getElementById(
  "featuredTrack"
);

const featuredPrev = document.getElementById(
  "featuredPrev"
);

const featuredNext = document.getElementById(
  "featuredNext"
);

const featuredCounter = document.getElementById(
  "featuredCounter"
);

const featuredProgress = document.getElementById(
  "featuredProgress"
);

const featuredPause = document.getElementById(
  "featuredPause"
);

if (
  featuredTrack &&
  featuredPrev &&
  featuredNext &&
  featuredCounter &&
  featuredProgress &&
  featuredPause
) {

  const slides = Array.from(
    featuredTrack.querySelectorAll(".featured-slide")
  );

  let currentSlide = 0;
  let autoPlay;
  let isPaused = false;
  let isHovering = false;
  let isFocused = false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const intervalTime = 7000;

  // Afstand tussen de slides berekenen

  function getSlideStep() {

    const slideWidth = slides[0].getBoundingClientRect().width;

    const gap = parseFloat(
      getComputedStyle(featuredTrack).gap
    ) || 0;

    return slideWidth + gap;
  }

  // Teller en voortgang bijwerken

  function updateSlider() {

    featuredCounter.textContent =
      String(currentSlide + 1).padStart(2, "0") +
      " / " +
      String(slides.length).padStart(2, "0");

    featuredProgress.style.width =
      ((currentSlide + 1) / slides.length * 100) + "%";
  }

  // Naar een bepaalde slide gaan

  function goToSlide(index) {

    currentSlide =
      (index + slides.length) % slides.length;

    featuredTrack.scrollTo({
      left: currentSlide * getSlideStep(),
      behavior: reducedMotion ? "auto" : "smooth"
    });

    updateSlider();
  }

  // Automatisch afspelen

  function stopAutoPlay() {

    clearInterval(autoPlay);
    autoPlay = null;
  }

  function startAutoPlay() {

    stopAutoPlay();

    if (
      isPaused ||
      isHovering ||
      isFocused ||
      document.hidden ||
      reducedMotion ||
      slides.length < 2
    ) {
      return;
    }

    autoPlay = setInterval(() => {
      goToSlide(currentSlide + 1);
    }, intervalTime);
  }

  // Vorige slide

  featuredPrev.addEventListener("click", () => {

    goToSlide(currentSlide - 1);
    startAutoPlay();

  });

  // Volgende slide

  featuredNext.addEventListener("click", () => {

    goToSlide(currentSlide + 1);
    startAutoPlay();

  });

  // Swipen en handmatig scrollen

  let scrollTimeout;

  featuredTrack.addEventListener("scroll", () => {

    clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {

      currentSlide = Math.min(
        slides.length - 1,
        Math.max(
          0,
          Math.round(
            featuredTrack.scrollLeft / getSlideStep()
          )
        )
      );

      updateSlider();

    }, 100);

  });

  // Pauzeren bij hover

  featuredTrack.addEventListener("mouseenter", () => {

    isHovering = true;
    stopAutoPlay();

  });

  featuredTrack.addEventListener("mouseleave", () => {

    isHovering = false;
    startAutoPlay();

  });

  // Pauzeren bij toetsenbordbediening

  featuredTrack.addEventListener("focusin", () => {

    isFocused = true;
    stopAutoPlay();

  });

  featuredTrack.addEventListener("focusout", () => {

    isFocused = false;
    startAutoPlay();

  });

  // Handmatige pauzeknop

  featuredPause.addEventListener("click", () => {

    isPaused = !isPaused;

    featuredPause.textContent =
      isPaused ? "Afspelen" : "Pauzeer";

    featuredPause.setAttribute(
      "aria-label",
      isPaused
        ? "Start automatische slider"
        : "Pauzeer automatische slider"
    );

    startAutoPlay();

  });

  // Pauzeren wanneer bezoeker de pagina verlaat

  document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }

  });

  // Begininstellingen

  updateSlider();
  startAutoPlay();

}
