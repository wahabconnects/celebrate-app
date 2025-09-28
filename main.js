function toggleTheme(){
    const isDarkMode = document.body.classList.contains("dark-mode");
    document.body.classList.toggle("dark-mode");
    const newTheme = document.body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    updateButtonText(isDarkMode);
}

function updateButtonText(){
    const isDarkMode = document.body.classList.contains("dark-mode");
    const themeToggleButton = document.getElementById("theme-toggle")
    themeToggleButton.textContent = isDarkMode ? "Switch to Light" : "Switch to Dark";
}

window.onload = function(){
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark"){
        document.body.classList.add("dark-mode")
    }
    updateButtonText(isDarkMode);
}