/* =================================
   PROMOTIONAL BAR
================================= */

const announcements =
    document.querySelectorAll(".announcement");

let currentAnnouncement = 0;

function showNextAnnouncement() {

    announcements[currentAnnouncement]
        .classList.remove("active");

    currentAnnouncement =
        (currentAnnouncement + 1) %
        announcements.length;

    announcements[currentAnnouncement]
        .classList.add("active");
}

setInterval(showNextAnnouncement, 4000);


/* =================================
   MOBILE MENU
================================= */

const menuButton =
    document.querySelector(".menu-button");

menuButton.addEventListener("click", function () {

    const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
        "aria-expanded",
        String(!isOpen)
    );

});
/* =================================
   PRODUCT IMAGE GALLERY
================================= */

const gallerySlides =
    document.querySelectorAll(".gallery-slide");

const galleryDots =
    document.querySelectorAll(".gallery-dot");

let currentSlide = 0;

let galleryTimer;


function showSlide(index) {

    gallerySlides.forEach((slide) => {
        slide.classList.remove("active");
    });

    galleryDots.forEach((dot) => {
        dot.classList.remove("active");
        dot.setAttribute("aria-current", "false");
    });


    gallerySlides[index].classList.add("active");

    galleryDots[index].classList.add("active");

    galleryDots[index].setAttribute(
        "aria-current",
        "true"
    );

    currentSlide = index;
}


/* =================================
   NEXT IMAGE
================================= */

function nextSlide() {

    const nextIndex =
        (currentSlide + 1) %
        gallerySlides.length;

    showSlide(nextIndex);
}


/* =================================
   AUTOMATIC ROTATION
================================= */

function startGalleryTimer() {

    clearInterval(galleryTimer);

    galleryTimer =
        setInterval(nextSlide, 5000);
}


startGalleryTimer();


/* =================================
   DOT CONTROLS
================================= */

galleryDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

        startGalleryTimer();

    });

});
/* =================================
   TOUCH / SWIPE CONTROLS
================================= */

const galleryWindow =
    document.querySelector(".gallery-window");

let touchStartX = 0;
let touchEndX = 0;


galleryWindow.addEventListener(
    "touchstart",
    (event) => {

        touchStartX =
            event.changedTouches[0].screenX;

    },
    { passive: true }
);


galleryWindow.addEventListener(
    "touchend",
    (event) => {

        touchEndX =
            event.changedTouches[0].screenX;

        handleSwipe();

    },
    { passive: true }
);


function handleSwipe() {

    const swipeDistance =
        touchEndX - touchStartX;


    /* Swipe LEFT → next image */

    if (swipeDistance < -50) {

        const nextIndex =
            (currentSlide + 1) %
            gallerySlides.length;

        showSlide(nextIndex);

        startGalleryTimer();

    }


    /* Swipe RIGHT → previous image */

    else if (swipeDistance > 50) {

        const previousIndex =
            (currentSlide - 1 +
                gallerySlides.length) %
            gallerySlides.length;

        showSlide(previousIndex);

        startGalleryTimer();

    }

}
/* =================================
   PRODUCT INFORMATION ACCORDIONS
================================= */

const accordionItems =
    document.querySelectorAll(".accordion-item");


accordionItems.forEach((item) => {

    const header =
        item.querySelector(".accordion-header");


    header.addEventListener("click", () => {


        const isAlreadyOpen =
            item.classList.contains("open");


        /* Close every accordion */

        accordionItems.forEach((otherItem) => {

            otherItem.classList.remove("open");

            otherItem
                .querySelector(".accordion-header")
                .setAttribute(
                    "aria-expanded",
                    "false"
                );

        });


        /* Open the selected accordion */

        if (!isAlreadyOpen) {

            item.classList.add("open");

            header.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

});