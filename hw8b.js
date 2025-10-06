document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("signupForm");
    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
  
    const nameRegex = /^[A-Za-z\s]{2,}$/; 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/; // min 6 chars, at least 1 letter and 1 number
  
    function showError(input, message) {
        const errorMsg = input.parentElement.querySelector(".error");
        errorMsg.textContent = message;
        input.style.borderColor = "red";
      }
    
      function showSuccess(input) {
        const errorMsg = input.parentElement.querySelector(".error");
        errorMsg.textContent = "";
        input.style.borderColor = "green";
      }
    
      function validateName() {
        if (!nameRegex.test(fullname.value.trim())) {
          showError(fullname, "Enter at least 2 letters (letters only).");
          return false;
        }
        showSuccess(fullname);
        return true;
      }
    
      function validateEmail() {
        if (!emailRegex.test(email.value.trim())) {
          showError(email, "Enter a valid email address.");
          return false;
        }
        showSuccess(email);
        return true;
      }
    
      function validatePassword() {
        if (!passwordRegex.test(password.value)) {
          showError(password, "At least 6 characters, 1 letter & 1 number.");
          return false;
        }
        showSuccess(password);
        return true;
      }
    
      function validateConfirmPassword() {
        if (password.value !== confirmPassword.value || confirmPassword.value === "") {
          showError(confirmPassword, "Passwords do not match.");
          return false;
        }
        showSuccess(confirmPassword);
        return true;
      }
    
      fullname.addEventListener("input", validateName);
      email.addEventListener("input", validateEmail);
      password.addEventListener("input", validatePassword);
      confirmPassword.addEventListener("input", validateConfirmPassword);
    
      form.addEventListener("submit", (e) => {
        e.preventDefault();
    
        const isValid =
          validateName() &&
          validateEmail() &&
          validatePassword() &&
          validateConfirmPassword();
    
        if (isValid) {
          alert("Form submitted successfully!");
          form.reset();
          document.querySelectorAll("input").forEach(input => input.style.borderColor = "grey");
        }
      });
    });