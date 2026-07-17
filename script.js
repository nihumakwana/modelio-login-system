document
.getElementById("loginForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    const email =
    document.getElementById("email").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const message =
    document.getElementById("message");

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Empty fields validation
    if(email === "" || password === ""){

        message.style.color = "#ff8080";

        message.textContent =
        "Please enter email and password.";

        return;
    }

    // Email validation
    if(!emailPattern.test(email)){

        message.style.color = "#ff8080";

        message.textContent =
        "Invalid email format.";

        return;
    }

    // Password minimum length
    if(password.length < 8){

        message.style.color = "#ff8080";

        message.textContent =
        "Password must be at least 8 characters.";

        return;
    }

    // Password maximum length
    if(password.length > 20){

        message.style.color = "#ff8080";

        message.textContent =
        "Password cannot exceed 20 characters.";

        return;
    }

    // Stored credentials
    const validEmail =
    "admin@modelio.com";

    const validPassword =
    "Model123";

    // Login validation
    if(
        email === validEmail &&
        password === validPassword
    ){

        message.style.color = "#90ee90";

        message.textContent =
        "Login Successful!";
    }
    else{

        message.style.color = "#ff8080";

        message.textContent =
        "Invalid Email or Password.";
    }

});

// Show Password Feature
document
.getElementById("showPass")
.addEventListener("change", function(){

    const passwordField =
    document.getElementById("password");

    passwordField.type =
    this.checked ? "text" : "password";

});