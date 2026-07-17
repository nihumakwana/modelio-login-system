document
.getElementById("loginForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    const username =
    document.getElementById("username").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const message =
    document.getElementById("message");

    if(username === "" || password === ""){

        message.style.color = "#ff8080";

        message.textContent =
        "Please enter username and password.";

        return;
    }

    const storedUser = "modeladmin";
    const storedPass = "Model123";

    if(
        username === storedUser &&
        password === storedPass
    ){

        message.style.color = "#90ee90";

        message.textContent =
        "Login Successful!";

    }
    else{

        message.style.color = "#ff8080";

        message.textContent =
        "Invalid Username or Password.";
    }

});

document
.getElementById("showPass")
.addEventListener("change", function(){

    const passwordField =
    document.getElementById("password");

    passwordField.type =
    this.checked ? "text" : "password";

});