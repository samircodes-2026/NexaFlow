const toggle =
document.querySelector(".menu-toggle");
const menu =
document.querySelector(".menu");
const links =
document.querySelectorAll(".menu a");

toggle.addEventListener("click", () => {
    menu.classList.toggle("active");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
    });
});

const sections =
document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const top =
        section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            section.classList.add("show");
        };
    });
});