// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const confirmPasswordFeedback = document.getElementById("confirmPasswordFeedback");

  form.addEventListener("submit", function (event) {
    // First, reset custom error for confirm password
    confirmPasswordInput.setCustomValidity("");
    confirmPasswordFeedback.textContent = "Please confirm your password.";

    // Check if passwords match
    if (passwordInput.value !== confirmPasswordInput.value) {
      confirmPasswordInput.setCustomValidity("Passwords do not match");
      confirmPasswordFeedback.textContent = "Passwords do not match.";
    }

    // Check overall form validity (HTML5 + our custom check)
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }

    // Add Bootstrap's was-validated class to show feedback
    form.classList.add("was-validated");
  });
});
