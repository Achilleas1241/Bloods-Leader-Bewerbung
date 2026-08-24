document.addEventListener("DOMContentLoaded", function () {

    const loader = document.getElementById("loader");
    const percent = document.getElementById("percent");
    const loadingBar = document.querySelector(".loader-line span");

    let progress = 0;

    // Loading-Animation
    const loadingInterval = setInterval(function () {

        progress += Math.floor(Math.random() * 8) + 4;

        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);

            if (percent) {
                percent.textContent = "100%";
            }

            if (loadingBar) {
                loadingBar.style.width = "100%";
            }

            // Loading Screen ausblenden
            setTimeout(function () {

                if (loader) {
                    loader.classList.add("hide");
                }

            }, 500);

        } else {

            if (percent) {
                percent.textContent = progress + "%";
            }

            if (loadingBar) {
                loadingBar.style.width = progress + "%";
            }
        }

    }, 100);


    // Navigation Smooth Scroll
    const navigationLinks = document.querySelectorAll(".navbar a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // Aktive Navigation
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar nav a");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 200;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

    });


    // Cursor Glow
    const cursorGlow = document.querySelector(".cursor-glow");

    if (cursorGlow) {

        document.addEventListener("mousemove", function (event) {

            cursorGlow.style.left = event.clientX + "px";
            cursorGlow.style.top = event.clientY + "px";

        });

    }


    // Kleine Reveal-Animation beim Scrollen
    const animatedElements = document.querySelectorAll(
        ".info-card, .story-container, .motivation-box, .concept-card, .leader-card, .rank-card"
    );

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    animatedElements.forEach(function (element) {
        observer.observe(element);
    });

});