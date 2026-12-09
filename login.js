
import { supabase } from "./supabase.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    message.textContent = "";

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Logging in...";

    try {
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        window.location.href = "dashboard.html";

    } catch (error) {
        message.textContent = error.message || "Login failed. Please try again.";
    } finally {
        button.disabled = false;
        button.textContent = "Login";
    }
});
