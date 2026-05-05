// Select all necessary UI elements
const passwordDisplay = document.querySelector("#passwordDisplay");
const lengthSlider = document.querySelector(".slider");
const lengthValue = document.querySelector(".length-value");
const generateBtn = document.querySelector(".generate-btn");
const copyBtn = document.querySelector(".copy-btn");
const checkboxes = document.querySelectorAll(".checkbox-group input");
const strengthStatus = document.querySelector(".strength-status");
const strengthFill = document.querySelector(".strength-fill");

// Character sets for generation
const characters = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-="
};

// Update length display when slider moves
lengthSlider.oninput = () => {
    lengthValue.textContent = lengthSlider.value;
};

// Main function to generate password
const generatePassword = () => {
    let staticPassword = "";
    let randomPassword = "";
    let passLength = lengthSlider.value;


    // Ensure at least one character type is selected
    if (![...checkboxes].some(cb => cb.checked)) {
        alert("Please select at least one character type!");
        return;
    }


    // Check which options are selected and build the pool
    if (checkboxes[0].checked) staticPassword += characters.upper;
    if (checkboxes[1].checked) staticPassword += characters.lower;
    if (checkboxes[2].checked) staticPassword += characters.numbers;
    if (checkboxes[3].checked) staticPassword += characters.symbols;

    for (let i = 0; i < passLength; i++) {
        let randomChar = staticPassword[Math.floor(Math.random() * staticPassword.length)];
        randomPassword += randomChar;
    }

    passwordDisplay.value = randomPassword;
    updateStrength(passLength);
};

// Simple logic to update the strength bar
const updateStrength = (length) => {
    if (length <= 8) {
        strengthStatus.textContent = "Weak";
        strengthFill.style.width = "30%";
        strengthFill.style.backgroundColor = "#e74c3c";
    } else if (length <= 12) {
        strengthStatus.textContent = "Medium";
        strengthFill.style.width = "60%";
        strengthFill.style.backgroundColor = "#f1c40f";
    } else {
        strengthStatus.textContent = "Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "#2ecc71";
    }
};

// Copy to clipboard functionality
copyBtn.onclick = () => {
    navigator.clipboard.writeText(passwordDisplay.value);
    copyBtn.textContent = "✅"; // Brief visual feedback
    setTimeout(() => copyBtn.textContent = "📋", 1500);
};

// Event listener for generate button
generateBtn.onclick = generatePassword;
