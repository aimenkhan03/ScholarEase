
import { supabase } from "./supabase.js";

const applicationList = document.getElementById("applicationList");
const message = document.getElementById("message");

async function loadApplications() {
    try {
        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            window.location.href = "login.html";
            return;
        }

        const { data: applications, error } = await supabase
            .from("applications")
            .select("scholarship_name, status, applied_at")
            .eq("student_id", user.id)
            .order("applied_at", { ascending: false });

        if (error) throw error;

        applicationList.replaceChildren();

        if (applications.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 3;
            cell.textContent = "You haven't submitted any applications yet.";

            row.appendChild(cell);
            applicationList.appendChild(row);
            return;
        }

        applications.forEach(application => {
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = application.scholarship_name;

            const statusCell = document.createElement("td");
            statusCell.textContent = application.status;
            statusCell.className =
                application.status.toLowerCase();

            const dateCell = document.createElement("td");
            dateCell.textContent = new Date(
                application.applied_at
            ).toLocaleDateString("en-IN");

            row.append(nameCell, statusCell, dateCell);
            applicationList.appendChild(row);
        });

    } catch (error) {
        message.textContent =
            error.message || "Unable to load applications.";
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

loadApplications();
