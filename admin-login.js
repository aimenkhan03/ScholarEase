
import { supabase } from "./supabase.js";

const form = document.getElementById("adminLoginForm");
const message = document.getElementById("message");

form.addEventListener("submit", async event => {
    event.preventDefault();

    message.textContent = "";

    const email = document.getElementById("email").value
        .trim().toLowerCase();

    const password = document.getElementById("password").value;

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Verifying...";

    try {
        const { error: loginError } =
            await supabase.auth.signInWithPassword({
                email,
                password
            });

        if (loginError) throw loginError;

        const { data, error } =
            await supabase.functions.invoke("admin-check");

        if (error) {
            let details = error.message;

            try {
                const response = await error.context.json();
                details = response.error || details;
            } catch {
                // Keep the original error message.
            }

            throw new Error("Admin verification failed: " + details);
        }

        if (!data?.isAdmin) {
            await supabase.auth.signOut();
            throw new Error(
                "This account does not have administrator permission."
            );
        }

        window.location.href = "admin-dashboard.html";

    } catch (error) {
        message.textContent =
            error.message || "Admin login failed.";
    } finally {
        button.disabled = false;
        button.textContent = "Admin Login";
    }
});
