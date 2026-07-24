document.addEventListener("DOMContentLoaded", () => {

    /* ===============================
       MOBILE MENU
    =============================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }


    /* ===============================
       STICKY HEADER
    =============================== */

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }

    });


    /* ===============================
       SMOOTH SCROLL
    =============================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });


    /* ===============================
       CONTACT FORM VALIDATION
    =============================== */

    const form = document.querySelector(".contact-form");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = form.querySelector('input[type="text"]');
            const email = form.querySelector('input[type="email"]');
            const subject = form.querySelectorAll('input[type="text"]')[1];
            const message = form.querySelector("textarea");

            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                subject.value.trim() === "" ||
                message.value.trim() === ""
            ) {

                alert("Please fill in all fields.");
                return;

            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email.value)) {

                alert("Please enter a valid email.");
                return;

            }

            alert("Message sent successfully!");

            form.reset();

        });

    }


    /* ===============================
       STAT COUNTER
    =============================== */

    const counters = document.querySelectorAll(".stat-card h2");

    let started = false;

    function startCounter() {

        if (started) return;

        const section = document.querySelector(".stats");

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            started = true;

            counters.forEach(counter => {

                const text = counter.innerText;

                const target = parseInt(text);

                if (isNaN(target)) return;

                let current = 0;

                const increment = Math.ceil(target / 80);

                const timer = setInterval(() => {

                    current += increment;

                    if (current >= target) {

                        current = target;
                        clearInterval(timer);

                    }

                    counter.innerText = current + "+";

                }, 25);

            });

        }

    }

    window.addEventListener("scroll", startCounter);


    /* ===============================
       SCROLL ANIMATION
    =============================== */

    const elements = document.querySelectorAll(
        ".service-card,.doctor-card,.department-card,.testimonial-card,.feature-card,.stat-card"
    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });

    elements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(40px)";
        el.style.transition = "0.7s ease";

        observer.observe(el);

    });


    /* ===============================
       BACK TO TOP BUTTON
    =============================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "↑";
    topBtn.id = "topBtn";

    document.body.appendChild(topBtn);

    Object.assign(topBtn.style, {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        border: "none",
        background: "#0d6efd",
        color: "#fff",
        fontSize: "22px",
        cursor: "pointer",
        display: "none",
        zIndex: "9999",
        boxShadow: "0 6px 15px rgba(0,0,0,.2)"
    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

});