
// Welcome Message
console.log("Welcome to Dilli Rani's Portfolio! 💜");

document.addEventListener("DOMContentLoaded", function () {

    // Theme Button
    const themeBtn = document.getElementById("themeBtn");

    if (themeBtn) {

        // Theme Toggle
        themeBtn.addEventListener("click", function () {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {
                themeBtn.textContent = "☀️";
                console.log("Dark Mode Activated");
            } else {
                themeBtn.textContent = "🌙";
                console.log("Light Mode Activated");
            }

        });

    } else {
        console.log("Theme button not found!");
    }

    // Welcome Animation in Console
    console.log(
        "%c Welcome to Dilli Rani's Portfolio! ",
        "background: linear-gradient(90deg,#a855f7,#ec4899); color:white; font-size:18px; padding:10px; border-radius:10px;"
    );

});





