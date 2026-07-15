// =======================================
// Mobile Warning
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    const isMobile =
        /Android|iPhone|iPad|iPod|Mobile/i.test(
            navigator.userAgent
        );

    if (!isMobile)
        return;

    const warning =
        document.getElementById("mobile-warning");

    const button =
        document.getElementById("continue-mobile");

    if (!warning || !button)
        return;

    warning.style.display = "flex";

    button.addEventListener("click", () => {

        warning.style.display = "none";

    });

});