
const form = document.getElementById("form");

function validateText(id, errorId, msg, min = 3) {
    const input = document.getElementById(id);
    const err = document.getElementById(errorId);

    if (!input.value.trim()) {
        err.textContent = msg;
        input.classList.add("invalid");
        return false;
    } else if (input.value.trim().length < min) {
        err.textContent = `Minimum ${min} characters required`;
        input.classList.add("invalid");
        return false;
    }

    err.textContent = "";
    input.classList.remove("invalid");
    return true;
}

function validateEmail() {
    const email = document.getElementById("email");
    const err = document.getElementById("emailError");
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email.value.trim())) {
        err.textContent = "Invalid Email";
        email.classList.add("invalid");
        return false;
    }
    err.textContent = "";
    email.classList.remove("invalid");
    return true;
}
function validateNumber(id, errorId, msg, min = 1, max = 50) {
    const input = document.getElementById(id);
    const err = document.getElementById(errorId);
    const value = input.value.trim();

    if (!value) {
        err.textContent = msg;
        input.classList.add("invalid");
        return false;
    } else if (isNaN(value) || value < min || value > max) {
        err.textContent = `Enter a valid number between ${min} and ${max}`;
        input.classList.add("invalid");
        return false;
    }

    err.textContent = "";
    input.classList.remove("invalid");
    return true;
}

function validatePassword() {
    const pass = document.getElementById("password");
    const err = document.getElementById("passwordError");

    
    let strong = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

    if (!strong.test(pass.value.trim())) {
        err.textContent = "Weak Password (A-Z, number, special required)";
        pass.classList.add("invalid");
        return false;
    }

    err.textContent = "";
    pass.classList.remove("invalid");
    return true;
}


function validatePhone() {
    const num = document.getElementById("number");
    const err = document.getElementById("numberError");
    let pattern = /^[6-9]\d{9}$/;

    if (!pattern.test(num.value.trim())) {
        err.textContent = "Enter valid 10 digit number";
        num.classList.add("invalid");
        return false;
    }
    err.textContent = "";
    num.classList.remove("invalid");
    return true;
}


function validatePincode() {
    const pin = document.getElementById("pincode");
    const err = document.getElementById("pincodeError");
    let pattern = /^[0-9]{6}$/;

    if (!pattern.test(pin.value.trim())) {
        err.textContent = "Enter valid 6 digit pincode";
        pin.classList.add("invalid");
        return false;
    }
    err.textContent = "";
    pin.classList.remove("invalid");
    return true;
}


function validateSelect(id, errorId, msg) {
    const sel = document.getElementById(id);
    const err = document.getElementById(errorId);

    if (!sel.value) {
        err.textContent = msg;
        sel.classList.add("invalid");
        return false;
    }
    err.textContent = "";
    sel.classList.remove("invalid");
    return true;
}

function validateSkills() {
    const checkboxes = document.getElementsByName("skills");
    const err = document.getElementById("skillError");

    let checked = false;
    checkboxes.forEach(ch => { if (ch.checked) checked = true });

    if (!checked) {
        err.textContent = "Select at least 1 skill";
        return false;
    }
    err.textContent = "";
    return true;
}

document.querySelectorAll("input, select").forEach(input => {
    input.addEventListener("blur", () => {
        if (input.type === "email") validateEmail();
        else if (input.type === "password") validatePassword();
        else if (input.id === "number") validatePhone();
        else if (input.id === "pincode") validatePincode();
        else if (input.id === "age") validateNumber("age", "ageError", "Required", 1, 50);
        else if (input.tagName === "SELECT") validateSelect(input.id, input.id + "Error", "Required");
        else {
    let errId = input.id + "Error";

    // Fix casing for special fields
    if (input.id === "mothername") errId = "motherNameError";
    if (input.id === "Moccupation") errId = "motherOccError";
    if (input.id === "fathername") errId = "fatherNameError";
    if (input.id === "Foccupation") errId = "fatherOccError";
    if (input.id === "schoolname") errId = "schoolError"; // also fix
    if (input.id === "class") errId = "classError";

    validateText(input.id, errId, "Required");
}

    });
});



form.addEventListener("submit", e => {
    e.preventDefault();

  let valid =
    validateText("firstName", "firstNameError", "Required") &&
    validateText("lastName", "lastNameError", "Required") &&
    validateEmail() &&
    validatePassword() &&
    validatePhone() &&
    validateNumber("age", "ageError", "Required", 1, 50) && // ← updated
    validateText("birthdate", "birthdateError", "Required") &&
    validateText("address", "addressError", "Required") &&
    validateSelect("gender", "genderError", "Select gender") &&
    validateSelect("qualification", "qualificationError", "Select qualification") &&
    validateText("schoolname", "schoolError", "Required") &&
    validateText("class", "classError", "Required") &&
    validateText("mothername", "motherNameError", "Required") &&
    validateText("Moccupation", "motherOccError", "Required") &&
    validateText("fathername", "fatherNameError", "Required") &&
    validateText("Foccupation", "fatherOccError", "Required") &&
    validateText("city", "cityError", "Required") &&
    validateText("state", "stateError", "Required") &&
    validatePincode() &&
    validateSkills();

    if (valid) {
        alert("Form Submitted Successfully ");
        form.reset();
    }
});
