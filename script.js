 
/* Index About - Scroll Number Counter */

document.addEventListener("DOMContentLoaded", function () {

    const aboutSection = document.querySelector(".index-about");

    if (!aboutSection) return;

    const counters = aboutSection.querySelectorAll(
        ".about-num .count-up"
    );

    if (!counters.length) return;

    let counterStarted = false;

    function startCounters() {

        if (counterStarted) return;

        counterStarted = true;

        counters.forEach(counter => {

            const target = Number(counter.dataset.target);

            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const currentValue = Math.floor(
                    progress * target
                );

                counter.textContent = currentValue;

                if (progress < 1) {

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.textContent = target;

                }
            }

            requestAnimationFrame(updateCounter);

        });
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startCounters();

                    observer.disconnect();

                }

            });

        },
        {
            threshold: 0.3
        }
    );

    observer.observe(aboutSection);

});


/* About Section - Left and Right Scroll Animation */

document.addEventListener("DOMContentLoaded", function () {

    const aboutSection = document.querySelector(".index-about");

    if (!aboutSection) return;

    const aboutText = aboutSection.querySelector(
        ".about-content1-div1"
    );

    const aboutImage = aboutSection.querySelector(
        ".about-img"
    );

    if (!aboutText || !aboutImage) return;

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    if (entry.target === aboutText) {

                        aboutText.classList.add(
                            "about-text-visible"
                        );

                    }

                    if (entry.target === aboutImage) {

                        aboutImage.classList.add(
                            "about-image-visible"
                        );

                    }

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    observer.observe(aboutText);

    observer.observe(aboutImage);

});


 /* Index Gallery Full Screen Viewer*/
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


/* Why Choose Us - Worker Image Scroll Animation */

document.addEventListener("DOMContentLoaded", function () {

    const lastSection = document.querySelector(".index-last");

    if (!lastSection) return;

    const workerImage = lastSection.querySelector("#workerImage");

    if (!workerImage) return;

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    workerImage.classList.add("image-visible");

                    observer.unobserve(workerImage);

                }

            });

        },

        {
            threshold: 0.2
        }

    );

    observer.observe(workerImage);

});

/* About Hero - Left and Right Scroll Animation */

document.addEventListener("DOMContentLoaded", function () {

    const aboutHero = document.querySelector(".about-hero");

    if (!aboutHero) return;

    const aboutText = aboutHero.querySelector(
        ".about-hero-content"
    );

    const aboutImage = aboutHero.querySelector(
        ".about-hero-img"
    );

    if (!aboutText || !aboutImage) return;

    // Enable animation only for this section
    aboutHero.classList.add("about-hero-ready");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    if (entry.target === aboutText) {

                        aboutText.classList.add(
                            "about-hero-text-visible"
                        );

                    }

                    if (entry.target === aboutImage) {

                        aboutImage.classList.add(
                            "about-hero-image-visible"
                        );

                    }

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    observer.observe(aboutText);
    observer.observe(aboutImage);

});

/* About Experience - Left and Right Scroll Animation */

document.addEventListener("DOMContentLoaded", function () {

    const experienceSection = document.querySelector(".about-exp");

    if (!experienceSection) return;

    const experienceImage = experienceSection.querySelector(
        ".exp-img"
    );

    const experienceText = experienceSection.querySelector(
        ".exp-con"
    );

    if (!experienceImage || !experienceText) return;

    // Enable animation only for About Experience
    experienceSection.classList.add("about-exp-ready");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    if (entry.target === experienceImage) {

                        experienceImage.classList.add(
                            "exp-image-visible"
                        );

                    }

                    if (entry.target === experienceText) {

                        experienceText.classList.add(
                            "exp-text-visible"
                        );

                    }

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    observer.observe(experienceImage);
    observer.observe(experienceText);

});
/* About Mission - Scroll Animation */

document.addEventListener("DOMContentLoaded", function () {

    const missionSection = document.querySelector(".about-mission");

    if (!missionSection) return;

    const missionImage = missionSection.querySelector(".mission-img");

    const missionText = missionSection.querySelector(".mission-con");

    const missionBox = missionSection.querySelector(".mission-div2");

    if (!missionImage || !missionText || !missionBox) return;

    // Enable animation only for Mission section
    missionSection.classList.add("mission-animation-ready");

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    if (entry.target === missionImage) {

                        missionImage.classList.add(
                            "mission-image-visible"
                        );

                    }

                    if (entry.target === missionText) {

                        missionText.classList.add(
                            "mission-text-visible"
                        );

                    }

                    if (entry.target === missionBox) {

                        missionBox.classList.add(
                            "mission-box-visible"
                        );

                    }

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    observer.observe(missionImage);

    observer.observe(missionText);

    observer.observe(missionBox);

});

/*Gallery Project Image Switch */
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

/*Service What We Do Video Overlay */

document.addEventListener("DOMContentLoaded", function () {

    const serviceMedia = document.querySelectorAll(
        ".service-what .what-media"
    );

    const isMobile = window.matchMedia(
        "(max-width: 768px)"
    );

    serviceMedia.forEach((media) => {

        const video = media.querySelector("video");

        if (!video) return;

        // DESKTOP - Play on Hover

        media.addEventListener("mouseenter", async function () {

            if (isMobile.matches) return;

            video.currentTime = 0;

            try {
                await video.play();
                media.classList.add("is-playing");
            } catch (error) {
                console.log("Video could not play:", error);
            }

        });

        // DESKTOP - Stop on Mouse Leave

        media.addEventListener("mouseleave", function () {

            if (isMobile.matches) return;

            video.pause();
            video.currentTime = 0;

            media.classList.remove("is-playing");

        });

        // MOBILE - Play / Pause on Click

        media.addEventListener("click", async function () {

            if (!isMobile.matches) return;

            if (media.classList.contains("is-playing")) {

                video.pause();
                media.classList.remove("is-playing");

            } else {

                try {
                    await video.play();
                    media.classList.add("is-playing");
                } catch (error) {
                    console.log("Video could not play:", error);
                }

            }

        });

        // When video ends

        video.addEventListener("ended", function () {

            media.classList.remove("is-playing");

        });

    });

});
