const saveBtn = document.getElementById("saveBtn");
const resetBtn = document.getElementById("resetBtn");

saveBtn.addEventListener("click", function(){

    const name = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const gender = document.getElementById("gender").value;
    const dob = document.getElementById("dob").value;
    const address = document.getElementById("address").value;

    if(
        name === "" ||
        email === "" ||
        phone === "" ||
        gender === "" ||
        dob === "" ||
        address === ""
    ){
        alert("Ellaa profile details-um fill pannunga ❌");
    }else{
        alert("Profile saved successfully ✅");

        console.log("Profile Details:");
        console.log(name, email, phone, gender, dob, address);

        
    }
});

resetBtn.addEventListener("click", function(){
    document.getElementById("fullname").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("gender").value = "";
    document.getElementById("dob").value = "";
    document.getElementById("address").value = "";
});
profileIcon.addEventListener("click", function () {

    let isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
        window.location.href = "profile.html";
    } else {
        window.location.href = "login.html";
    }
});
console.log("Profile JS Connected");

const profileIcon = document.getElementById("profileIcon");

profileIcon.addEventListener("click", function () {
    console.log("Profile clicked");
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
        window.location.href = "profile.html";
    } else {
        window.location.href = "login.html";
    }
});



