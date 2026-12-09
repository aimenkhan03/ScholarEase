
import { supabase } from "./supabase.js";

const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    message.textContent = "";

    if (!name || name.length > 100) {
        message.textContent = "Please enter a valid full name.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Registering...";

    try {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name: name
                }
            }
        });

        if (error) throw error;

        message.textContent = data.session
            ? "Registration successful! You can now log in."
            : "Registration successful! Please check your email to confirm your account.";

        form.reset();

    } catch (error) {
        message.textContent = error.message || "Registration failed. Please try again.";
    } finally {
        button.disabled = false;
        button.textContent = "Register";
    }
});
