
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       ASSIGN SCROLL ANIMATIONS
    ===================================== */

    const animationGroups = [
        {
            selector: ".about-hero-content",
            animation: "reveal-left"
        },
        {
            selector: ".about-hero-img",
            animation: "reveal-right"
        },
        {
            selector: ".exp-img",
            animation: "reveal-left"
        },
        {
            selector: ".exp-con",
            animation: "reveal-bottom"
        },
        {
            selector: ".mission-img",
            animation: "reveal-left"
        },
        {
            selector: ".mission-con, .mission-div2",
            animation: "reveal-bottom"
        }
    ];

    const revealItems = [];

    animationGroups.forEach((group) => {

        document.querySelectorAll(group.selector).forEach((element) => {

            element.classList.add(group.animation);

            element.classList.remove("scroll-visible");

            revealItems.push(element);

        });

    });


    /* =====================================
       SCROLL REVEAL OBSERVER
    ===================================== */

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("scroll-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealItems.forEach((item) => {

            revealObserver.observe(item);

        });

    } else {

        revealItems.forEach((item) => {

            item.classList.add("scroll-visible");

        });

    }


    /* =====================================
       PREPARE EXPERIENCE COUNTERS
    ===================================== */

    const counterHeadings = document.querySelectorAll(
        ".exp-con2-val h3"
    );

    const counters = [];

    counterHeadings.forEach((heading) => {

        const targetMatch = heading.textContent.match(/\d+/);

        if (!targetMatch) return;

        const target = Number(targetMatch[0]);

        // Preserve the existing plus icon, if present
        const plusIcon = heading.querySelector("i");

        // Create a span for the animated number
        const number = document.createElement("span");

        number.classList.add("count-up");

        number.dataset.target = target;

        number.textContent = "0";

        // Replace the number while keeping the icon
        heading.textContent = "";

        heading.appendChild(number);

        if (plusIcon) {

            plusIcon.classList.add("counter-plus");

            heading.appendChild(plusIcon);

        }

        counters.push(number);

    });


    /* =====================================
       NUMBER COUNT-UP ANIMATION
    ===================================== */

    function animateCounter(counter) {

        const target = Number(counter.dataset.target) || 0;

        const duration = 1600;

        const startTime = performance.now();

        function updateCount(now) {

            const progress = Math.min(
                (now - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            const currentValue = Math.floor(target * eased);

            counter.textContent = currentValue.toLocaleString();

            if (progress < 1) {

                requestAnimationFrame(updateCount);

            } else {

                counter.textContent = target.toLocaleString();

            }

        }

        requestAnimationFrame(updateCount);

    }


    if ("IntersectionObserver" in window) {

        const countObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.5
            }
        );

        counters.forEach((counter) => {

            countObserver.observe(counter);

        });

    } else {

        counters.forEach((counter) => {

            counter.textContent = Number(
                counter.dataset.target
            ).toLocaleString();

        });

    }


    /* =====================================
       GALLERY FULLSCREEN IMAGE VIEWER
    ===================================== */

    const galleryButtons = Array.from(
        document.querySelectorAll(".gallery-open")
    );

    const lightbox = document.getElementById("galleryLightbox");

    if (galleryButtons.length && lightbox) {

        const lightboxImage = lightbox.querySelector(".lightbox-image");

        const counter = lightbox.querySelector(".lightbox-count");

        const closeButton = lightbox.querySelector(".lightbox-close");

        const prevButton = lightbox.querySelector(".lightbox-prev");

        const nextButton = lightbox.querySelector(".lightbox-next");

        let currentIndex = 0;


        function showImage(index) {

            currentIndex =
                (index + galleryButtons.length) % galleryButtons.length;

            const thumbnail =
                galleryButtons[currentIndex].querySelector("img");

            if (!thumbnail) return;

            lightboxImage.src = thumbnail.src;

            lightboxImage.alt =
                thumbnail.alt || `Project image ${currentIndex + 1}`;

            if (counter) {

                counter.textContent =
                    `${currentIndex + 1} / ${galleryButtons.length}`;

            }

        }


        function openLightbox(index) {

            showImage(index);

            lightbox.classList.add("is-open");

            lightbox.setAttribute("aria-hidden", "false");

            document.body.classList.add("lightbox-active");

            if (closeButton) closeButton.focus();

        }


        function closeLightbox() {

            lightbox.classList.remove("is-open");

            lightbox.setAttribute("aria-hidden", "true");

            document.body.classList.remove("lightbox-active");

        }


        galleryButtons.forEach((button, index) => {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                openLightbox(index);

            });

        });


        if (closeButton) {

            closeButton.addEventListener("click", closeLightbox);

        }


        if (prevButton) {

            prevButton.addEventListener("click", function () {

                showImage(currentIndex - 1);

            });

        }


        if (nextButton) {

            nextButton.addEventListener("click", function () {

                showImage(currentIndex + 1);

            });

        }


        lightbox.addEventListener("click", function (event) {

            if (event.target === lightbox) {

                closeLightbox();

            }

        });


        document.addEventListener("keydown", function (event) {

            if (!lightbox.classList.contains("is-open")) return;

            if (event.key === "Escape") {

                closeLightbox();

            }

            if (event.key === "ArrowLeft") {

                showImage(currentIndex - 1);

            }

            if (event.key === "ArrowRight") {

                showImage(currentIndex + 1);

            }

        });

    }


    /* =====================================
       STAFF CARD HOVER EFFECTS
    ===================================== */

    document.querySelectorAll(".staff-card").forEach((staffCard) => {

        const staffInfo = staffCard.querySelector(
            ".staff1, .staff2, .staff3, .staff4"
        );

        if (!staffInfo) return;

        staffCard.addEventListener("mouseenter", () => {

            staffInfo.style.opacity = "1";

        });

        staffCard.addEventListener("mouseleave", () => {

            staffInfo.style.opacity = "0";

        });

    });

});
 /* =====================================
       SCROLL ANIMATIONS
    ===================================== */

    const revealItems = document.querySelectorAll(
        ".about-content1-div1, .about-img, #workerImage"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("scroll-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.25,
                rootMargin: "0px 0px -50px 0px"
            }
        );

        revealItems.forEach((item) => {

            // Start in hidden state
            item.classList.remove("scroll-visible");

            // Observe until it enters the viewport
            revealObserver.observe(item);

        });


        /* =====================================
           NUMBER COUNT-UP ANIMATION
        ===================================== */

        const counters = document.querySelectorAll(".count-up");

        const countObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (!entry.isIntersecting) return;

                    const counter = entry.target;

                    const target = Number(counter.dataset.target) || 0;

                    const duration = 1600;

                    const startTime = performance.now();

                    function updateCount(now) {

                        const progress = Math.min(
                            (now - startTime) / duration,
                            1
                        );

                        const eased = 1 - Math.pow(1 - progress, 3);

                        counter.textContent = Math.floor(
                            target * eased
                        ).toLocaleString();

                        if (progress < 1) {

                            requestAnimationFrame(updateCount);

                        } else {

                            counter.textContent =
                                target.toLocaleString();

                        }

                    }

                    requestAnimationFrame(updateCount);

                    observer.unobserve(counter);

                });

            },
            {
                threshold: 0.55
            }
        );

        counters.forEach((counter) => {

            countObserver.observe(counter);

        });

    } else {

        // Fallback for browsers without IntersectionObserver
        revealItems.forEach((item) => {

            item.classList.add("scroll-visible");

        });

        document.querySelectorAll(".count-up").forEach((counter) => {

            counter.textContent = Number(
                counter.dataset.target || 0
            ).toLocaleString();

        });

    }

/* =====================================
   PROJECT IMAGE SWITCHING
===================================== */

const projectImageSets = [
    {
        default: "./img/image_01.png",
        interior: "./img/image_01_interior.png",
        furniture: "./img/image_01_furniture.png",
    },
    {
        default: "./img/image_02.png",
        interior: "./img/image_02_interior.png",
        furniture: "./img/image_02_furniture.png",
    },
    {
        default: "./img/image_03.png",
        interior: "./img/image_03_interior.png",
        furniture: "./img/image_03_furniture.png",
    },
    {
        default: "./img/image_04.png",
        interior: "./img/image_04_interior.png",
        furniture: "./img/image_04_furniture.png",
    },
    {
        default: "./img/image_05.png",
        interior: "./img/image_05_interior.png",
        furniture: "./img/image_05_furniture.png",
    },
    {
        default: "./img/image_06.png",
        interior: "./img/image_06_interior.png",
        furniture: "./img/image_06_furniture.png",
    },
    {
        default: "./img/image_07.png",
        interior: "./img/image_07_interior.png",
        furniture: "./img/image_07_furniture.png",
    },
    {
        default: "./img/image_08.png",
        interior: "./img/image_08_interior.png",
        furniture: "./img/image_08_furniture.png",
    },
    {
        default: "./img/image_09.png",
        interior: "./img/image_09_interior.png",
        furniture: "./img/image_09_furniture.png",
    },
    {
        default: "./img/image_10.png",
        interior: "./img/image_10_interior.png",
        furniture: "./img/image_10_furniture.png",
    },
    {
        default: "./img/image_11.png",
        interior: "./img/image_11_interior.png",
        furniture: "./img/image_11_furniture.png",
    },
    {
        default: "./img/image_12.png",
        interior: "./img/image_12_interior.png",
        furniture: "./img/image_12_furniture.png",
    },
    {
        default: "./img/image_13.png",
        interior: "./img/image_13_interior.png",
        furniture: "./img/image_13_furniture.png",
    },
    {
        default: "./img/image_14.png",
        interior: "./img/image_14_interior.png",
        furniture: "./img/image_14_furniture.png",
    },
    {
        default: "./img/image_15.png",
        interior: "./img/image_15_interior.png",
        furniture: "./img/image_15_furniture.png",
    }
];

const projectImages = document.querySelectorAll(".project-img img");

const imageStates = ["default", "interior", "furniture"];

projectImages.forEach((img, index) => {

    const imageSet = projectImageSets[index];

    if (!imageSet) return;

    let currentState = 0;

    img.addEventListener("click", function (event) {

        event.preventDefault();
        event.stopPropagation();

        currentState = (currentState + 1) % imageStates.length;

        const nextState = imageStates[currentState];

        img.src = imageSet[nextState];

    });

});

/* =====================================
   SERVICE IMAGE TO VIDEO HOVER
   Only works on the Services page
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const serviceMedia = document.querySelectorAll(
        ".service-what .what-media"
    );

    serviceMedia.forEach((media) => {

        const video = media.querySelector("video");

        if (!video) return;

        // Start video when cursor enters
        media.addEventListener("mouseenter", async function () {

            video.currentTime = 0;

            try {
                await video.play();

                media.classList.add("is-playing");

            } catch (error) {

                console.log("Video could not play:", error);

            }

        });

        // Stop video when cursor leaves
        media.addEventListener("mouseleave", function () {

            video.pause();

            video.currentTime = 0;

            media.classList.remove("is-playing");

        });

    });

});
