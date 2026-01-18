console.log("Index JS Loaded");

const navLinks = document.querySelectorAll(".menu ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});

document.getElementById("profileIcon").addEventListener("click", () => {
    window.location.href = "profile.html"; 
});
const bottomItems = document.querySelectorAll(".bottom-item");

bottomItems.forEach(item => {
    item.addEventListener("click", () => {
        bottomItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
    });
});
