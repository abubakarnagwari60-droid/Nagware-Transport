
// ========================================
// NAGWARE WEBSITE JAVASCRIPT
// ========================================

// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    // Show button when visitor scrolls down
    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    // Return to the top when clicked
    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
