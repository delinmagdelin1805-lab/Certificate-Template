/* Certificate Animation */

const certificate =
    document.querySelector(".certificate");

/* Hover Animation */

certificate.addEventListener("mousemove", () => {

    certificate.style.transform =
        "scale(1.01)";

});

certificate.addEventListener("mouseleave", () => {

    certificate.style.transform =
        "scale(1)";

});