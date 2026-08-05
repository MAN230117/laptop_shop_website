// ===============================
// COMMON VARIABLES
// ===============================

const header = document.querySelector(".topbar");
const navToggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".menu");
const navLinks = document.querySelectorAll(".menu a");
const year = document.getElementById("year");

// ===============================
// STICKY HEADER
// ===============================

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("scrolled", window.scrollY > 40);
    }
});

// ===============================
// MOBILE MENU
// ===============================

if (navToggle && menu) {

    navToggle.addEventListener("click", () => {

        menu.classList.toggle("open");

        navToggle.innerHTML =
            menu.classList.contains("open") ? "✕" : "☰";

    });

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            menu.classList.remove("open");
            navToggle.innerHTML = "☰";

        });

    });

    document.addEventListener("click", (e) => {

        if (
            !menu.contains(e.target) &&
            !navToggle.contains(e.target)
        ) {
            menu.classList.remove("open");
            navToggle.innerHTML = "☰";
        }

    });

}

// ===============================
// FOOTER YEAR
// ===============================

if (year) {
    year.textContent = new Date().getFullYear();
}

// ===============================
// SCROLL REVEAL
// ===============================

const revealItems = document.querySelectorAll(
    ".service-card, .feature-card, .metric-card, .showcase-card, .step"
);

if (revealItems.length) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealItems.forEach(item => observer.observe(item));

}

// ===============================
// ACTIVE MENU
// ===============================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (window.scrollY >= top) {
            current = section.id;
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ===============================
// HERO PARALLAX
// ===============================

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if (hero) {
        hero.style.backgroundPositionY =
            window.scrollY * 0.3 + "px";
    }

});

// ===============================
// BUTTON HOVER
// ===============================

document.querySelectorAll(".hero-btn,.service-btn,.footer-btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-5px)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "";

    });

});

// ===============================
// WHATSAPP FORM
// ===============================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value.trim();

        if (!name || !phone || !service) {
            alert("Please fill all required fields.");
            return;
        }

        const whatsappNumber = "919309248726";

        const text =
`🔧 *New Service Booking*

👤 Name: ${name}

📞 Phone: ${phone}

📧 Email: ${email || "Not Provided"}

💻 Service: ${service}

📝 Problem:
${message || "Not Provided"}

--------------------------
Sent from Tech Life Website`;

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

        bookingForm.reset();

    });

}

// ===============================
// Gallery Filter
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active Button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(item => {

            if (filter === "all") {

                item.style.display = "block";

            } else {

                if (item.classList.contains(filter)) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }

            }

        });

    });

});