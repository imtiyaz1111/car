window.addEventListener("scroll", function () {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 120) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
});

document.addEventListener("DOMContentLoaded", () => {

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const sections = document.querySelectorAll("section");
    const navbar = document.getElementById("navbar");
    const navHeight = navbar.offsetHeight;

    /* ================= CLICK SCROLL ================= */
    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");

            if (targetId.startsWith("#")) {
                e.preventDefault();

                const targetSection = document.querySelector(targetId);
                if (!targetSection) return;

                const offsetTop = targetSection.offsetTop - navHeight + 1;

                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth"
                });

                // Close mobile menu after click
                const menu = document.getElementById("menu");
                if (menu.classList.contains("show")) {
                    new bootstrap.Collapse(menu).hide();
                }
            }
        });
    });

    /* ================= ACTIVE MENU ON SCROLL ================= */
    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 20;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });

    /* ================= STICKY NAVBAR ================= */
    window.addEventListener("scroll", () => {
        if (window.scrollY > 150) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    });

});
