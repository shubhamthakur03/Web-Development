// BY REGEX ALSOYOU CAN DO
let form = document.querySelector("#myForm");

let email = document.querySelector("#email");
let password = document.querySelector("#password");

let emailMsg = document.querySelector("#emailMsg");
let passwordMsg = document.querySelector("#passwordMsg");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let emailValue = email.value.trim();
    let passwordValue = password.value;

    // Email validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let emailValid = emailPattern.test(emailValue);

    // Password validation
    let passwordValid =
        passwordValue.length >= 8 &&
        /[A-Z]/.test(passwordValue) &&
        /[a-z]/.test(passwordValue) &&
        /[0-9]/.test(passwordValue) &&
        /[^A-Za-z0-9]/.test(passwordValue);

    // Email result
    if (emailValid) {
        emailMsg.innerText = "Valid Email Address";
        emailMsg.className = "success";
    } else {
        emailMsg.innerText = "Invalid Email Address";
        emailMsg.className = "error";
    }

    // Password result
    if (passwordValid) {
        passwordMsg.innerText = "Strong Password";
        passwordMsg.className = "success";
    } else {
        passwordMsg.innerText = "Password must contain at least 8 characters, uppercase, lowercase, number and special character";
        passwordMsg.className = "error";
    }

    // Final result
    if (emailValid && passwordValid) {
        alert("Registration Successful!");
    }

});
