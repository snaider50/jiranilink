
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });
}


// FORM SUBMISSIONS

const forms = document.querySelectorAll(".data-form");

forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(form);
        const details = {};

        formData.forEach(function (value, key) {
            details[key] = value;
        });

        const submission = {
            id: Date.now(),
            date: new Date().toISOString(),
            details: details
        };

        // Save a demo submission in this browser.
        const savedData = JSON.parse(
            localStorage.getItem("jiranilinkSubmissions") || "[]"
        );

        savedData.push(submission);

        localStorage.setItem(
            "jiranilinkSubmissions",
            JSON.stringify(savedData)
        );

        const message = form.querySelector(".form-message");

        if (message) {
            message.textContent =
                "Thank you! Your information has been saved in this browser. 💚";
        }

        form.reset();
    });
});
