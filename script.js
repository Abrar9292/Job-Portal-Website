document.addEventListener("DOMContentLoaded", function () {
    const counters = document.querySelectorAll(".counter");

    counters.forEach((counter) => {
        counter.innerText = "0";
        const target = Number(counter.getAttribute("data-target"));
        const increment = Math.ceil(target / 80);

        function updateCounter() {
            const current = Number(counter.innerText);

            if (current < target) {
                counter.innerText = current + increment;
                setTimeout(updateCounter, 25);
            } else {
                counter.innerText = target + "+";
            }
        }

        updateCounter();
    });

    const applyForm = document.getElementById("applyForm");

    if (applyForm) {
        applyForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const submitBtn = document.querySelector(".portal-submit-btn");
            submitBtn.innerHTML = "Submitting...";
            submitBtn.style.opacity = "0.8";

            setTimeout(() => {
                alert("Application submitted successfully!");
                applyForm.reset();
                submitBtn.innerHTML = "Submit Application";
                submitBtn.style.opacity = "1";
            }, 1200);
        });
    }

    const searchBtn = document.querySelector(".search-box button");

    if (searchBtn) {
        searchBtn.addEventListener("click", function () {
            alert("Job search activated successfully!");
        });
    }

    window.addEventListener("scroll", function () {
        const navbar = document.querySelector(".portal-navbar");

        if (window.scrollY > 50) {
            navbar.style.padding = "14px 0";
            navbar.style.background = "rgba(15,23,42,0.98)";
        } else {
            navbar.style.padding = "18px 0";
            navbar.style.background = "rgba(15,23,42,0.92)";
        }
    });
});