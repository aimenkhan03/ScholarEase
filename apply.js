
import { supabase } from "./supabase.js";

const form = document.getElementById("applyForm");
const message = document.getElementById("message");

const allowedScholarships = [
    "National Scholarship Portal",
    "AICTE Scholarship",
    "Karnataka SSP Scholarship"
];

async function checkLogin() {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = "login.html";
        return null;
    }

    return user;
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    message.textContent = "";

    const scholarshipName =
        document.getElementById("scholarship").value;

    if (!allowedScholarships.includes(scholarshipName)) {
        message.textContent = "Please select a valid scholarship.";
        return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Submitting...";

    try {
        const user = await checkLogin();

        if (!user) return;

        const { error } = await supabase
            .from("applications")
            .insert({
                student_id: user.id,
                scholarship_name: scholarshipName
            });

        if (error) throw error;

        message.textContent =
            "Application submitted successfully! Status: Pending.";

        form.reset();

    } catch (error) {
        message.textContent =
            error.message || "Unable to submit application.";
    } finally {
        button.disabled = false;
        button.textContent = "Submit Application";
    }
});

document.getElementById("logoutBtn").addEventListener("click", async event => {
    event.preventDefault();

    const { error } = await supabase.auth.signOut();

    if (error) {
        message.textContent = error.message;
        return;
    }

    window.location.href = "login.html";
});

checkLogin();
