function validateForm() {

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let email = document.getElementById("email").value.trim();
  let mobile = document.getElementById("mobile").value.trim();

  if (username === "") {
    alert("Username cannot be empty");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long");
    return false;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return false;
  }

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    alert("Enter a valid email address");
    return false;
  }

  let mobilePattern = /^[0-9]{10}$/;

  if (!mobilePattern.test(mobile)) {
    alert("Mobile number must be exactly 10 digits");
    return false;
  }

  alert("Registration Successful!");
  return true;
}