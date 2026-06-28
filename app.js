const galleryImages = [
    {
        title: "Jellyfish",
        src: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&w=900&q=80",
        alt: "Glowing jellyfish floating in dark blue water"
    },
    {
        title: "Clownfish",
        src: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&w=900&q=80",
        alt: "Orange clownfish swimming underwater"
    },
    {
        title: "Macaw",
        src: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&w=900&q=80",
        alt: "Colorful blue and yellow macaw"
    },
    {
        title: "Squirrel",
        src: "https://images.unsplash.com/photo-1507666405895-422eee7d517f?auto=format&w=900&q=80",
        alt: "Small squirrel standing in dramatic light"
    },
    {
        title: "Grey Cat",
        src: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&w=900&q=80",
        alt: "Grey cat looking sideways near green leaves"
    },
    {
        title: "Red Cardinal",
        src: "https://images.unsplash.com/photo-1549608276-5786777e6587?auto=format&w=900&q=80",
        alt: "Red cardinal perched on thin branches"
    },
    {
        title: "Red Panda",
        src: "https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?auto=format&w=900&q=80",
        alt: "Red panda leaning around a tree trunk"
    },
    {
        title: "Tree Frog",
        src: "https://images.unsplash.com/photo-1524668951403-d44b28200ce0?auto=format&w=900&q=80",
        alt: "Bright green frog climbing a red flower"
    },
    {
        title: "Antelope",
        src: "https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&w=900&q=80",
        alt: "Antelope looking toward the camera"
    },
    {
        title: "Bald Eagle",
        src: "https://images.unsplash.com/photo-1544648720-132573cb590d?auto=format&w=900&q=80",
        alt: "Bald eagle flying through misty air"
    }
];

const galleryImage = document.querySelector(".gallery-image");
const galleryTitle = document.querySelector(".gallery-title");
const previousImage = document.querySelector(".previous-image");
const nextImage = document.querySelector(".next-image");

let currentImageIndex = 0;

function showImage() {
    galleryImage.src = galleryImages[currentImageIndex].src;
    galleryImage.alt = galleryImages[currentImageIndex].alt;
    galleryTitle.textContent = galleryImages[currentImageIndex].title;
}

function showNextImage() {
    currentImageIndex++;

    if (currentImageIndex === galleryImages.length) {
        currentImageIndex = 0;
    }

    showImage();
}

function showPreviousImage() {
    currentImageIndex--;

    if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }

    showImage();
}

nextImage.addEventListener("click", showNextImage);
previousImage.addEventListener("click", showPreviousImage);

showImage();
