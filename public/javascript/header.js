import { fetchProfile } from "/app.js";

const usernamedisplay = document.getElementById("display-username");
usernamedisplay.textContent = "Loading...";

const profile = await fetchProfile();

if (!profile) {
    usernamedisplay.textContent = "Guest";
} else {
    usernamedisplay.textContent = profile.username;
}