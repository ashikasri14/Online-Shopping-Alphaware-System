const loginBtn = document.getElementById("loginBtn");
const resetBtn = document.getElementById("resetBtn");

loginBtn.addEventListener("click", function(){
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if(user === "" || pass === ""){
        alert("Please fill all fields");
    }else{
        alert("Login successful");
        
    }
});

resetBtn.addEventListener("click", function(){
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
});
loginBtn.addEventListener("click", function () {
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "home.html";
});
loginBtn.addEventListener("click", function () {
    // check inputs here...
    localStorage.setItem("isLoggedIn", "true"); 
    window.location.href = "home.html"; 
});
