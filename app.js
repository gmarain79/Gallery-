const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxTitle = document.querySelector(".lightbox-title");
const closeLightbox = document.querySelector(".close-lightbox");

function openLightbox(item) {
    const image = item.querySelector("img");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxTitle.textContent = item.dataset.title;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
}

function closePreview() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
}

galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
});

closeLightbox.addEventListener("click", closePreview);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closePreview();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("active")) {
        closePreview();
    }
});
