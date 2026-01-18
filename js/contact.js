
const loginBtn = document.querySelector(".menu ul li:nth-child(5)");
loginBtn.addEventListener("click", () => {
    window.location.href = "login.html";
});


const profileIcon = document.querySelector(".profile-icon");
profileIcon.addEventListener("click", () => {
    window.location.href = "profile.html";
});

const contactForm = document.querySelector(".contact-container form");
const sendBtn = document.querySelector(".contact-container button");

sendBtn.addEventListener("click", (e) => {
    e.preventDefault(); 
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
    const message = contactForm.querySelector('textarea').value;

    if(name && email && subject && message){
        alert(`Message Sent!\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`);
        contactForm.reset();
    } else {
        alert("Please fill all fields before sending!");
    }
});
