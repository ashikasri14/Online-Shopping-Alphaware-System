console.log("About page JS connected");
const menuItems = document.querySelectorAll(".menu ul li");
menuItems.forEach(item => {
    item.addEventListener("click", () => {
        const text = item.innerText.toLowerCase();

        if (text === "home") {
            window.location.href = "index.html";
        } 
        else if (text === "products") {
            window.location.href = "products.html";
        } 
        else if (text === "about") {
            window.location.href = "about.html";
        } 
        else if (text === "contact") {
            window.location.href = "contact.html";
        }
    });
});
