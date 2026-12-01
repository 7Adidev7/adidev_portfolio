
// Select the dark mode button
const themeButton = document.getElementById("theme-toggle");

// Select the body element
const body = document.body;


// Check whether the user previously selected dark mode
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    body.classList.add("dark-mode");
}


// Update the button text
function updateThemeButton() {

    const isDark = body.classList.contains("dark-mode");

    if (isDark) {
        themeButton.textContent = "☀ Light Mode";
        themeButton.setAttribute("aria-pressed", "true");
    } else {
        themeButton.textContent = "🌙 Dark Mode";
        themeButton.setAttribute("aria-pressed", "false");
    }

}


// Change the theme when the button is clicked
themeButton.addEventListener("click", function() {

    body.classList.toggle("dark-mode");

    // Save the selected theme
    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        localStorage.setItem("portfolio-theme", "light");
    }

    updateThemeButton();

});


// Set the correct button text when the page loads
updateThemeButton();
