/* Hero slider and testimonial slider (site.js must load first) */

const slideTime = 5000;

// Move the slider automatically, and pause while people use it
function autoPlay(slider, showNext) {
  if (lessMotion) return;

  let isPaused = false;
  const pause = () => { isPaused = true; };
  const play = () => { isPaused = false; };

  slider.addEventListener("mouseenter", pause);
  slider.addEventListener("mouseleave", play);
  slider.addEventListener("touchstart", pause, { passive: true });
  slider.addEventListener("focusin", pause);
  slider.addEventListener("focusout", play);

  setInterval(() => {
    if (!isPaused && !document.hidden) showNext();
  }, slideTime);
}


// Hero slider: one large photo in the center, others at the sides
function setupHeroSlider(slider) {
  const photoList = slider.querySelector(".hero-slides");
  let current = 0;

  // Copy the photos so the slider can loop without gaps
  [...photoList.children].forEach((photo) => {
    const copy = photo.cloneNode();
    copy.setAttribute("aria-hidden", "true");
    photoList.append(copy);
  });

  const photos = [...photoList.children];
  const total = photos.length;

  function placePhotos() {
    photos.forEach((photo, index) => {
      const position = ((index - current + 2 + total) % total) - 2;
      const oldPosition = Number(photo.style.getPropertyValue("--slide-position"));
      // A photo that goes to the other end jumps there, so it does not fly across
      photo.classList.toggle("is-jumping", Math.abs(position - oldPosition) > 1);
      photo.style.setProperty("--slide-position", position);
    });
  }

  function showNext() {
    current = (current + 1) % total;
    placePhotos();
  }

  function showPrevious() {
    current = (current - 1 + total) % total;
    placePhotos();
  }

  slider.querySelector(".slider-next").addEventListener("click", showNext);
  slider.querySelector(".slider-previous").addEventListener("click", showPrevious);

  // Swipe on touch screens
  let touchStart = 0;
  slider.addEventListener("touchstart", (event) => {
    touchStart = event.touches[0].clientX;
  }, { passive: true });
  slider.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStart;
    if (distance < -40) showNext();
    if (distance > 40) showPrevious();
  });

  placePhotos();
  autoPlay(slider, showNext);
}


// Testimonial slider: scrolls one card at a time
function setupTestimonialSlider(slider) {
  const track = slider.querySelector(".testimonial-track");

  function move(direction) {
    const cards = track.children;
    const cardStep = cards[1].offsetLeft - cards[0].offsetLeft;
    const lastPosition = track.scrollWidth - track.clientWidth;
    let position = track.scrollLeft + direction * cardStep;

    // Go back to the other end after the last card
    if (track.scrollLeft >= lastPosition - 5 && direction > 0) position = 0;
    if (track.scrollLeft <= 5 && direction < 0) position = lastPosition;

    track.scrollTo({ left: position, behavior: lessMotion ? "auto" : "smooth" });
  }

  slider.querySelector(".slider-next").addEventListener("click", () => move(1));
  slider.querySelector(".slider-previous").addEventListener("click", () => move(-1));
  autoPlay(slider, () => move(1));
}


document.querySelectorAll(".hero-slider").forEach(setupHeroSlider);
document.querySelectorAll(".testimonial-slider").forEach(setupTestimonialSlider);
