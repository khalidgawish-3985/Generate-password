const copyBtn = document.getElementById("y");
const input = document.getElementById("inpu");
const msg = document.getElementById("msg");

const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const upperCheck = document.getElementById("upper");
const lowerCheck = document.getElementById("lower");
const numberCheck = document.getElementById("number");
const symbolCheck = document.getElementById("symbol");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}<>?";

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function w() {

  let chars = "";

  if (upperCheck.checked) chars += upper;
  if (lowerCheck.checked) chars += lower;
  if (numberCheck.checked) chars += numbers;
  if (symbolCheck.checked) chars += symbols;

  if (chars === "") {
    alert("Select at least one option.");
    return;
  }

  let password = "";

  for (let i = 0; i < lengthSlider.value; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  input.value = password;

  checkStrength(password);
}

function checkStrength(password) {

  let score = 0;

  if (password.length >= 12) score++;

  if (/[A-Z]/.test(password)) score++;

  if (/[a-z]/.test(password)) score++;

  if (/[0-9]/.test(password)) score++;

  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 2) {

    strengthBar.style.width = "30%";
    strengthBar.style.background = "#ef4444";
    strengthText.textContent = "Weak Password";

  } else if (score <= 4) {

    strengthBar.style.width = "70%";
    strengthBar.style.background = "#f59e0b";
    strengthText.textContent = "Medium Password";

  } else {

    strengthBar.style.width = "100%";
    strengthBar.style.background = "#22c55e";
    strengthText.textContent = "Strong Password";

  }

}

copyBtn.addEventListener("click", () => {

  if (!input.value) return;

  navigator.clipboard.writeText(input.value);

  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 2000);

});

w();
