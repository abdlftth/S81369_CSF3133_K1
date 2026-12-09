// --- 1. Form Completion Progress Bar ---
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");
const readyMessage = document.getElementById("readyMessage");

function updateProgress() {
    let filledCount = 0;

    // Count how many of the 4 required fields have text or a selected option
    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    // Each field contributes 25% (4 fields x 25% = 100%)
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressPercent.textContent = percentage + "%";

    // Display message when all fields are filled
    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing/clearing (input) and dropdown selection (change)
trackedFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// --- 2. Form Submission Handling ---
const membershipForm = document.getElementById("membershipForm");

membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for signing up with KampusFit Club!");
    membershipForm.reset();
    updateProgress();
});

// --- 3. Coach Contact Button ---
const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function () {
    alert("You can reach Coach Amirul at amirul.coach@kampusfit.edu.my");
});