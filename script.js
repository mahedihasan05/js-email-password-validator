let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");
let resultMessage = document.querySelector("#resultMessage");
let btn = document.querySelector("#button");
let form = document.querySelector("form");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();
  emailError.textContent = "";
  passwordError.textContent = "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  let emailans = emailRegex.test(email.value);
  let passwordans = passwordRegex.test(password.value);
  let isValid = true;
  if (!emailans) {
    emailError.textContent = "Email is incorrect";
    emailError.style.display = "initial";
    isValid = false;
  }
  if (!passwordans) {
    passwordError.textContent = "Weak password";
    passwordError.style.display = "initial";
    isValid = false;
  }
  if (isValid) {
    resultMessage.textContent = "Everything is correct";
    resultMessage.style.display = "initial";
  }
//   email.value = "";
//   password.value = "";
});
