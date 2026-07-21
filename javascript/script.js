function login()
{
    let email = document.getElementById("email").Value;
    let password = document.getElementById("password").Value;
    let error = document.getElementById("erroe").Value; 

// simple condition
if (email === "admin@1234" && password === "1234"){

    //save login state in localStorage
    localStorage.setItem("isloggedin","true");
    localStorage.setItem("user",email);

    //redirect
    window.location.href = "home.html";
}
else{
    error.innertext = "Invalid email or pasword";
}
}



function togglePassword() {
    let passwordInput = document.getElementById("password");
    
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
}
}


function toggleMenu() {

    let menu = document.getElementById("navMenu");
    let icon = document.getElementById("menuIcon");

    menu.classList.toggle("show");

    if (menu.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
}