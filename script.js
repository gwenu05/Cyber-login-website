const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let isValid = true;

  // Reset states
  emailInput.classList.remove('invalid');
  passwordInput.classList.remove('invalid');
  emailError.textContent = '';
  passwordError.textContent = '';

  // Validate email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value)) {
    emailInput.classList.add('invalid');
    emailError.textContent = 'Please enter a valid email address.';
    isValid = false;
  }

  // Validate password
  if (passwordInput.value.length < 6) {
    passwordInput.classList.add('invalid');
    passwordError.textContent = 'Password must be at least 6 characters.';
    isValid = false;
  }

  if (isValid) {
    alert('Login successful! (Demo)');
    form.reset();
  }
});