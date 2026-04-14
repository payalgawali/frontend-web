const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const strengthMessage = document.getElementById("strengthMessage");

// Password Strength Check
if (passwordInput) {
  passwordInput.addEventListener("input", () => {
    const pass = passwordInput.value;
    let strength = "";

    if (pass.length < 6) {
      strength = "Weak Password (min 6 characters)";
      strengthMessage.style.color = "red";
    } else if (!/[A-Z]/.test(pass) || !/[0-9]/.test(pass) || !/[!@#$%^&*]/.test(pass)) {
      strength = "Medium (add A-Z, 0-9, and symbols)";
      strengthMessage.style.color = "orange";
    } else {
      strength = "Strong Password ✅";
      strengthMessage.style.color = "limegreen";
    }

    strengthMessage.textContent = strength;
  });
}

// Confirm Password Check
if (document.getElementById("registerForm")) {
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    if (passwordInput.value !== confirmPasswordInput.value) {
      e.preventDefault();
      alert("Passwords do not match!");
    }
  });
}

//
const pass = document.getElementById("password");
const showEye = document.getElementById("showEye");
const hideEye = document.getElementById("hideEye");

showEye.addEventListener("click", () => {
    pass.type = "text";
    showEye.style.display = "none";
    hideEye.style.display = "block";
});

hideEye.addEventListener("click", () => {
    pass.type = "password";
    hideEye.style.display = "none";
    showEye.style.display = "block";
});
console.log("Services page loaded successfully!");

document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();  // Stop actual form submit for now

    alert("🎉 Registration Successful!");

    // Optionally redirect to login page:
    // window.location.href = "login.html";
});
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault(); // stop page refresh

    const pass = document.getElementById("password").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    // Check if passwords match
    if (pass !== confirmPass) {
        alert("❌ Passwords do not match!");
        return;
    }

    // If all good → show success message
    alert("🎉 Registration Successful!");

    // Optional redirect
    // window.location.href = "login.html";
});

// Registration form submit event
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();

    
    const phone = contact.value.trim();
    const address = document.getElementById("address").value.trim();
    const password = pw.value.trim();
    const confirmPassword = confirmPw.value.trim();
    const email = this.querySelector("input[name='email']").value.trim();

    // Validation checks
    if (checkStrength(password) !== "Strong ✅") {
      alert("Please choose a strong password (use uppercase, lowercase, number, symbol).");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if(!validateEmail(email)){
      alert("valid email required");
    }
    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit contact number.");
      return;
    }

    // Save to localStorage (simulate database)
    
    const user = { email, password, phone, address };
    localStorage.setItem(email, JSON.stringify(user));

    alert("Registration successful!");
    window.location.href = "login.html";
  });
  
function Register(){
    // Normally you check email/password
    window.location.href = "login.html";
}
document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();

    
    const email = this.querySelector("input[name='email']").value.trim();
    const phone = this.querySelector("input[name='phone']").value.trim();
    const address = this.querySelector("input[name='address']").value.trim();
    
    const password = this.querySelector("input[name='regPassword']").value.trim();
    const confirm = this.querySelector("input[name='confirmPassword']").value.trim();

    
    if(!validateEmail(email)){
        alert("Valid email required");
        return;
    }
    if(!/^\d{10}$/.test(phone)){
        alert("Phone must be 10 digits");
        return;
    }
    
    if(password.length < 6){
        alert("Password must be at least 6 characters");
        return;
    }
    if(password !== confirm){
        alert("Passwords do not match");
        return;
    }

    // Registration successful
    alert("Registration Successful!");
    closeForms();          // close registration form
    openLogin();           // open login form
});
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