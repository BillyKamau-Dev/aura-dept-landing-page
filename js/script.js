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

const mobileMenu =
    document.querySelector("#mobile-menu");


/* =================================
   OPEN / CLOSE MENU
================================= */

if (menuButton && mobileMenu) {

    menuButton.addEventListener("click", function () {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";


        if (isOpen) {

            closeMobileMenu();

        } else {

            openMobileMenu();

        }

    });


    /* =================================
       OPEN MENU
    ================================== */

    function openMobileMenu() {

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

        menuButton.setAttribute(
            "aria-label",
            "Close menu"
        );

        mobileMenu.classList.add("is-open");

        mobileMenu.setAttribute(
            "aria-hidden",
            "false"
        );

    }


    /* =================================
       CLOSE MENU
    ================================== */

    function closeMobileMenu() {

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Open menu"
        );

        mobileMenu.classList.remove("is-open");

        mobileMenu.setAttribute(
            "aria-hidden",
            "true"
        );

    }


    /* =================================
       CLOSE AFTER MENU LINK IS CLICKED
    ================================== */

    const mobileMenuLinks =
        document.querySelectorAll(
            ".mobile-menu-link"
        );


    mobileMenuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            closeMobileMenu();

        });

    });


    /* =================================
       CLOSE MENU WHEN USER SCROLLS
    ================================== */

    window.addEventListener("scroll", function () {

        if (
            menuButton.getAttribute(
                "aria-expanded"
            ) === "true"
        ) {

            closeMobileMenu();

        }

    }, { passive: true });

}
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
/* =================================
   SHIPPING & RETURNS ACCORDIONS
================================= */

const policyToggles = document.querySelectorAll(".policy-toggle");

policyToggles.forEach(function (toggle) {

    toggle.addEventListener("click", function () {

        const policyItem = toggle.closest(".policy-item");

        const isOpen = policyItem.classList.contains("is-open");

        if (isOpen) {

            policyItem.classList.remove("is-open");

            toggle.setAttribute("aria-expanded", "false");

        } else {

            policyItem.classList.add("is-open");

            toggle.setAttribute("aria-expanded", "true");

        }

    });

});
/* =================================
   FAQ MAIN ACCORDION
================================= */

const faqContainer = document.querySelector(".faq-container");

const faqMainToggle = document.querySelector(".faq-main-toggle");

if (faqContainer && faqMainToggle) {

    faqMainToggle.addEventListener("click", function () {

        const isOpen =
            faqContainer.classList.contains("is-open");

        if (isOpen) {

            faqContainer.classList.remove("is-open");

            faqMainToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        } else {

            faqContainer.classList.add("is-open");

            faqMainToggle.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

}


/* =================================
   FAQ QUESTIONS
================================= */

const faqQuestions =
    document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        const faqItem =
            question.closest(".faq-item");

        const isOpen =
            faqItem.classList.contains("is-open");

        if (isOpen) {

            faqItem.classList.remove("is-open");

            question.setAttribute(
                "aria-expanded",
                "false"
            );

        } else {

            faqItem.classList.add("is-open");

            question.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

});


/* =================================
   ABOUT AURA DEPT. ACCORDION
================================= */

const aboutSection =
    document.querySelector(".about-section");

const aboutToggle =
    document.querySelector(".about-toggle");


if (aboutSection && aboutToggle) {

    aboutToggle.addEventListener(
        "click",
        function () {

            const isOpen =
                aboutSection.classList.contains(
                    "is-open"
                );


            if (isOpen) {

                aboutSection.classList.remove(
                    "is-open"
                );

                aboutToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            } else {

                aboutSection.classList.add(
                    "is-open"
                );

                aboutToggle.setAttribute(
                    "aria-expanded",
                    "true"
                );

            }

        }
    );

}