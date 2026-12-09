
import { supabase } from "./supabase.js";

const message = document.getElementById("message");

async function loadProfile() {
    try {
        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            window.location.href = "login.html";
            return;
        }

        const { data: student, error } = await supabase
            .from("students")
            .select("name, email, created_at")
            .eq("id", user.id)
            .single();

        if (error) throw error;

        document.getElementById("profileName").textContent =
            student.name;

        document.getElementById("profileEmail").textContent =
            student.email;

        document.getElementById("profileDate").textContent =
            new Date(student.created_at).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            });

    } catch (error) {
        message.textContent =
            error.message || "Unable to load profile.";
    }
}

document.getElementById("logoutBtn").addEventListener("click", async event => {
    event.preventDefault();

    const { error } = await supabase.auth.signOut();

    if (error) {
        message.textContent = error.message;
        return;
    }

    window.location.href = "login.html";
});

loadProfile();
