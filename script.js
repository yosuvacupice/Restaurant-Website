// HEART CHANGER
const allHearts = document.querySelectorAll(".heart_change_icon");
allHearts.forEach(heart => {
    heart.addEventListener("click", () => {
        heart.classList.toggle("fa-regular");
        heart.classList.toggle("fa-solid");
    });
});