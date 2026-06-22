const passwordOutput = document.querySelector("#password");
const lengthInput = document.querySelector("#length");
const lengthValue = document.querySelector("#length-value");
const uppercaseInput = document.querySelector("#uppercase");
const numbersInput = document.querySelector("#numbers");
const symbolsInput = document.querySelector("#symbols");
const generateButton = document.querySelector("#generate");
const copyButton = document.querySelector("#copy");
const message = document.querySelector("#message");

const lower = "abcdefghijklmnopqrstuvwxyz";
const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{};:,.?";

function randomCharacter(characters) {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return characters[values[0] % characters.length];
}

function generatePassword() {
  let characters = lower;
  if (uppercaseInput.checked) characters += upper;
  if (numbersInput.checked) characters += numbers;
  if (symbolsInput.checked) characters += symbols;

  const length = Number(lengthInput.value);
  let password = "";
  for (let index = 0; index < length; index += 1) {
    password += randomCharacter(characters);
  }

  passwordOutput.textContent = password;
  message.textContent = "";
}

async function copyPassword() {
  const password = passwordOutput.textContent;
  if (!password || password === "Click generate") {
    message.textContent = "Generate a password first.";
    return;
  }

  await navigator.clipboard.writeText(password);
  message.textContent = "Copied to clipboard.";
}

lengthInput.addEventListener("input", () => {
  lengthValue.textContent = lengthInput.value;
});

generateButton.addEventListener("click", generatePassword);
copyButton.addEventListener("click", copyPassword);

generatePassword();

