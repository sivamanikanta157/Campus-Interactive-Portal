const themeButton = document.getElementById("theme-toggle");

// Theme Toggle Function

themeButton.addEventListener("click", function () {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {

        document.documentElement.setAttribute("data-theme", "light");

        themeButton.textContent = "🌙 Dark Mode";

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        themeButton.textContent = "☀️ Light Mode";

    }

});
