import "./styles.css";
import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";

document.addEventListener("DOMContentLoaded", () => {
    const content = document.getElementById("content");

    function clearContent() {
        content.textContent = "";
    }

    document.getElementById("homeBtn").addEventListener("click", () => {
        clearContent();
        loadHome();
    });

    document.getElementById("menuBtn").addEventListener("click", () => {
        clearContent();
        loadMenu();
    });

    document.getElementById("contactBtn").addEventListener("click", () => {
        clearContent();
        loadContact();
    });

    loadHome();
});