import { fetchUser } from "/app.js";
import { postUser } from "/app.js";
import { login, fetchProfile } from "/app.js";

// check if logged in
const active = await fetchProfile() ? true : false;
const loginObjects = document.querySelectorAll(".login-objects");
const settingsObjects = document.querySelectorAll(".settings-objects");
loginObjects.forEach(obj => obj.style.display = "none");
settingsObjects.forEach(obj => obj.style.display = "none");


if (active) { // logged in (settings page)
    loginObjects.forEach(obj => obj.style.display = "none");
    settingsObjects.forEach(obj => obj.style.display = "block");
} else { // logged out (login/signup page)
    loginObjects.forEach(obj => obj.style.display = "block");
    settingsObjects.forEach(obj => obj.style.display = "none");
}

// logged out
const loginform = document.getElementById("login-form");
loginform.addEventListener("submit", async event => {
    event.preventDefault();
    const username = document.getElementById("username-login")
    const password = document.getElementById("password-login")

    if (!username.value || !password.value) {
        console.log("missing non-null fields");
        return
    }

    const response = await login(username.value, password.value);
    console.log(response);
});

const signupform = document.getElementById("signup-form");
signupform.addEventListener("submit", async event => {
    event.preventDefault();
    const username = document.getElementById("username-signup")
    const email = document.getElementById("email-signup")
    const password = document.getElementById("password-signup")

    if (!username.value || !password.value) {
        console.log("missing non-null fields");
        return
    }

    postUser(username.value, password.value, email.value);
});