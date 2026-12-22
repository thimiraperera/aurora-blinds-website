/* Gallery: open photos in a large popup (site.js must load first) */

const photoLinks = [...document.querySelectorAll(".gallery-photo")];
const viewer = document.querySelector(".photo-viewer");
const viewerImage = viewer.querySelector(".photo-viewer-image");
const viewerText = viewer.querySelector(".photo-viewer-text");
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photoLinks.length) % photoLinks.length;
  const link = photoLinks[currentPhoto];
  const description = link.querySelector("img").alt;

  viewerImage.src = link.href;
  viewerImage.alt = description;
  viewerText.textContent = `${currentPhoto + 1} / ${photoLinks.length}`;
}

photoLinks.forEach((link, index) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPhoto(index);
    viewer.showModal();
  });
});

viewer.querySelector(".slider-previous").addEventListener("click", () => showPhoto(currentPhoto - 1));
viewer.querySelector(".slider-next").addEventListener("click", () => showPhoto(currentPhoto + 1));
viewer.querySelector(".photo-viewer-close").addEventListener("click", () => viewer.close());

// Fade in each photo when it has loaded
viewerImage.addEventListener("load", () => {
  if (!lessMotion) viewerImage.animate({ opacity: [0, 1] }, 350);
});

// Arrow keys change the photo
viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
});

// Click outside the photo to close
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});
