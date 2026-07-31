const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const switchButton = document.getElementById("switchButton");
const switchText = document.getElementById("switchText");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

let loginMode = true;

/* SWITCH */
switchButton.addEventListener("click", () => {
    loginMode = !loginMode;

    loginForm.classList.toggle("hidden");
    signupForm.classList.toggle("hidden");

    switchText.textContent = loginMode
        ? "Don't have an account?"
        : "Already have an account?";

    switchButton.textContent = loginMode
        ? "Sign Up"
        : "Sign In";
});

/* TOAST */
function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

/* LOGIN */
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Login successful");
});

/* SIGNUP */
signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Account created");
});

/* PASSWORD TOGGLE */
document.querySelectorAll(".eye-button").forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.password);

        input.type = input.type === "password"
            ? "text"
            : "password";
    });
});

/* SOCIAL */
document.getElementById("googleButton").onclick = () => {
    showToast("Google login");
};

document.getElementById("githubButton").onclick = () => {
    showToast("GitHub login");
};
