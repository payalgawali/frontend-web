function submitRegistration(){
let email = document.getElementById("regEmail").value;
let contact = document.getElementById("regContact").value;
let pass = document.getElementById("regPassword").value;
let confirm = document.getElementById("regConfirmPassword").value;


let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let strongPassPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;


document.getElementById("emailError").textContent =
emailPattern.test(email) ? "" : "Invalid email format";


document.getElementById("contactError").textContent =
contact.length === 10 && !isNaN(contact) ? "" : "Contact must be 10 digits";


document.getElementById("passError").textContent =
strongPassPattern.test(pass)
? ""
: "Password must contain uppercase, lowercase, number & symbol (min 8 chars)";


document.getElementById("confirmError").textContent =
pass === confirm ? "" : "Passwords do not match";


if (
emailPattern.test(email) &&
contact.length === 10 && !isNaN(contact) &&
strongPassPattern.test(pass) &&
pass === confirm
){
alert("Registration successful!");
showLogin();
}
}