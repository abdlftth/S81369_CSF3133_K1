// ==========================================
// 1. Automatic Image Slideshow
// ==========================================
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) return;

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Advance to the next slide (loop back to 1 after the last slide)
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide using 0-based indexing
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start the slideshow on page load
showSlides();

// ==========================================
// 2. Volunteer Registration Progress Bar
// ==========================================
let progress = 0;

const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMessage = document.getElementById("status-message");

// Increase progress by 10% per click until 100%
joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        progressBar.style.width = progress + "%";
        progressText.textContent = progress + "%";

        // Disable Join button and show full message at 100%
        if (progress === 100) {
            statusMessage.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

// Reset progress back to 0% and re-enable Join button
resetBtn.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressText.textContent = "0%";
    statusMessage.textContent = "";
    joinBtn.disabled = false;
});

// ==========================================
// 3. Independent Collapsible FAQ Items
// ==========================================
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Toggle active indicator on the clicked button
        this.classList.toggle("active");

        // Open or close only the panel immediately following this button
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});