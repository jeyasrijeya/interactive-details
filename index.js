const formElement = document.getElementById("form");
const fullName = document.getElementById("name");
const cardNumber = document.getElementById("number");
const cvcNumber = document.getElementById("cvc");
const monthInput = document.querySelector(".js-month");
const yearInput = document.querySelector(".js-year");

const frontNumber = document.querySelector(".front-number");
const userName = document.querySelector(".user-name");
const expiryDate = document.querySelector(".expiry-date");
const frontMonth = document.querySelector(".front-month");
const frontYear = document.querySelector(".front-year");
const backCvc = document.querySelector(".back-cvc");

const completeButton = document.querySelector(".complete-button");
const thankYouPage = document.querySelector(".completed");

function nameValidation() {
  const namePattern = /^[A-Za-z\s'-]+$/;
  const nameField = document.querySelector(".js-full-name");
  const nameInput = fullName.value.trim();
  const errorDisplay = nameField.querySelector(".error-message");

  if (nameInput === "") {
    fullName.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    return false;
  } else if (!namePattern.test(nameInput)) {
    fullName.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    errorDisplay.textContent =
      "Please enter a valid name (letters and spaces only).";
    return false;
  } else {
    fullName.style.borderColor = "hsl(278, 94%, 30%)";
    userName.innerText = nameInput;
    errorDisplay.classList.add("hidden");
    return true;
  }
}

function numberValidation() {
  const numberField = document.querySelector(".js-number-field");
  const errorDisplay = numberField.querySelector(".error-message");
  const cardNumberValue = cardNumber.value.trim();

  if (cardNumberValue === "") {
    cardNumber.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    return false;
  } else if (!/^\d+$/.test(cardNumberValue)) {
    cardNumber.style.borderColor = "hsl(0, 100%, 66%)";
    cardNumber.classList.remove("hidden");
    errorDisplay.textContent = "Wrong format, only number";
    return false;
  } else if (cardNumberValue.length !== 16) {
    cardNumber.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    errorDisplay.textContent = "Inputs must be exactly 16 digits";
    return false;
  } else {
    cardNumber.style.borderColor = "hsl(278, 94%, 30%)";
    errorDisplay.classList.add("hidden");
    frontNumber.innerText = cardNumberValue;
    return true;
  }
}

function cvcValidation() {
  const cvcField = document.querySelector(".js-cvc");
  const errorDisplay = cvcField.querySelector(".error-message");
  const cvcNumberValue = cvcNumber.value.trim();

  if (cvcNumberValue === "") {
    cvcNumber.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    return false;
  } else if (!/^\d+$/.test(cvcNumberValue)) {
    cvcNumber.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    errorDisplay.textContent = "Wrong format, only number";
    return false;
  } else if (cvcNumberValue.length !== 3) {
    cvcNumber.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    errorDisplay.textContent = "Inputs must be exactly 3 digits";
    return false;
  } else {
    cvcNumber.style.borderColor = "hsl(278, 94%, 30%)";
    errorDisplay.classList.add("hidden");
    backCvc.innerText = cvcNumberValue;
    return true;
  }
}

function expiryMonthValidation() {
  const dateField = document.querySelector(".date");
  // const dateInputs = document.querySelector(".js-date");
  const errorDisplay = dateField.querySelector(".error-message");
  const monthValue = monthInput.value.trim();

  if (!/^\d{1,2}$/.test(monthValue)) {
    monthInput.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    return false;
  } else if (Number(monthValue) < 1 || Number(monthValue) > 12) {
    monthInput.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    errorDisplay.textContent = "Invalid month";
    return false;
  } else {
    monthInput.style.borderColor = "hsl(278, 94%, 30%)";
    errorDisplay.classList.add("hidden");
    frontMonth.innerText = monthValue;
    return true;
  }
}

function expiryYearValidation() {
  const dateField = document.querySelector(".date");
  const errorDisplay = dateField.querySelector(".error-message");
  const yearValue = yearInput.value.trim();
  if (!/^\d{1,2}$/.test(yearValue)) {
    yearInput.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    return false;
  } else if (Number(yearValue) < 24) {
    yearInput.style.borderColor = "hsl(0, 100%, 66%)";
    errorDisplay.classList.remove("hidden");
    errorDisplay.textContent = "Invalid year";
    return false;
  } else {
    yearInput.style.borderColor = "hsl(278, 94%, 30%)";
    errorDisplay.classList.add("hidden");
    frontYear.innerText = yearValue;
    return true;
  }
}

function resetInputs() {
  fullName.innerText = "";
  cardNumber.innerText = "";
  cvcNumber.innerText = "";
  monthInput.innerText = "";
  yearInput.innerText = "";

  frontNumber.innerText = "0000 0000 0000 0000";
  userName.innerText = "Jane Appleseed";
  frontMonth.innerText = "00";
  frontYear.innerText = "00";
}

formElement.addEventListener("submit", (e) => {
  e.preventDefault();
  const isValidName = nameValidation();
  const isValidNumber = numberValidation();
  const isValidCvc = cvcValidation();
  const isValidMonth = expiryMonthValidation();
  const isValidYear = expiryYearValidation();

  if (
    isValidName &&
    isValidNumber &&
    isValidCvc &&
    isValidMonth &&
    isValidYear
  ) {
    formElement.style.display = "none";
    thankYouPage.classList.remove("hidden");
  }
});

completeButton.addEventListener("click", () => {
  formElement.style.display = "flex";
  thankYouPage.classList.add("hidden");
  resetInputs();
});