
import { supabase } from "./supabase.js";

async function loadDashboard() {
    const message = document.getElementById("message");

    try {
        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            window.location.href = "login.html";
            return;
        }

        // Get student profile
        const { data: student, error: profileError } =
            await supabase
                .from("students")
                .select("name")
                .eq("id", user.id)
                .single();

        if (profileError) throw profileError;

        document.getElementById("welcome").textContent =
            `Welcome, ${student.name}!`;

        // Get student's applications
        const { data: applications, error: appError } =
            await supabase
                .from("applications")
                .select("id, status")
                .eq("student_id", user.id);

        if (appError) throw appError;

        const total = applications.length;
        const approved = applications.filter(
            app => app.status === "Approved"
        ).length;

        const pending = applications.filter(
            app => app.status === "Pending"
        ).length;

        document.getElementById("totalApplications").textContent = total;
        document.getElementById("approvedApplications").textContent = approved;
        document.getElementById("pendingApplications").textContent = pending;

    } catch (error) {
        message.textContent =
            error.message || "Unable to load dashboard.";
    }
}

document.getElementById("logoutBtn").addEventListener("click", async (event) => {
    event.preventDefault();

    const { error } = await supabase.auth.signOut();

    if (error) {
        document.getElementById("message").textContent = error.message;
        return;
    }

    window.location.href = "login.html";
});

loadDashboard();
