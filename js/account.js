const form = document.getElementById("signupForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    localStorage.setItem("alphawareUser", JSON.stringify({
        name: name,
        email: email,
        password: password
    }));

    alert("Account created successfully!");
    window.location.href = "login.html";
});
