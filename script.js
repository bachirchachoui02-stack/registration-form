// Select elements
const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

// On submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get values
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();

    // Email pattern check
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    // Validation
    if (name === "") return showError("Name is required");
    if (!email.match(emailPattern)) return showError("Invalid email format");
    if (phone.length < 8) return showError("Phone number is too short");

    // Success
    showSuccess("Registration successful!");

    form.reset();
});

// Functions to show messages
function showError(text) {
    message.textContent = "⚠ " + text;
    message.style.color = "red";
}

function showSuccess(text) {
    message.textContent = "✔ " + text;
    message.style.color = "green";
}
