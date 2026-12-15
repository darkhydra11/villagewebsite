(() => {
  const images = [
    { src: "IMG_VillageHall1.jpeg", alt: "Wroxton Village Hall, photo 1" },
    { src: "IMG_VillageHall2.jpeg", alt: "Wroxton Village Hall, photo 2" },
    { src: "IMG_VillageHall3.jpg", alt: "Wroxton Village Hall, photo 3" },
    { src: "IMG_VillageHall4.jpeg", alt: "Wroxton Village Hall, photo 4" }
  ];
  const init = () => {
    const carousel = document.querySelector(".carousel");
    if (!carousel) return;
    const image = carousel.querySelector(".carousel-image");
    const status = carousel.querySelector(".carousel-status");
    const previous = carousel.querySelector(".carousel-button--previous");
    const next = carousel.querySelector(".carousel-button--next");
    if (!image || !status || !previous || !next) return;
    let current = 0;
    const show = (index) => {
      current = (index + images.length) % images.length;
      image.src = images[current].src;
      image.alt = images[current].alt;
      status.textContent = "Photo " + (current + 1) + " of " + images.length;
    };
    previous.addEventListener("click", () => show(current - 1));
    next.addEventListener("click", () => show(current + 1));
    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); show(current - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); show(current + 1); }
    });
    let touchStartX = null;
    carousel.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", (event) => {
      if (touchStartX === null) return;
      const movement = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(movement) > 50) show(current + (movement < 0 ? 1 : -1));
      touchStartX = null;
    }, { passive: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
