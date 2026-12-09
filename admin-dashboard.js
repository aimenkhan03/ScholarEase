
import { supabase } from "./supabase.js";

const message = document.getElementById("message");

async function loadAdminDashboard() {
    try {
        // Check whether a user is logged in.
        const { data: { user }, error: authError } =
            await supabase.auth.getUser();

        if (authError || !user) {
            window.location.href = "admin-login.html";
            return;
        }

        // Verify administrator permission.
        const { data: permission, error: permissionError } =
            await supabase.functions.invoke("admin-check");

        if (permissionError || !permission?.isAdmin) {
            await supabase.auth.signOut();
            window.location.href = "admin-login.html";
            return;
        }

        // Load administrator dashboard data.
        const { data, error } =
            await supabase.functions.invoke("admin-data");

        if (error) throw error;
        if (!data || data.error) {
            throw new Error(data?.error || "Unable to load data.");
        }

        displayStatistics(data.stats);
        displayStudents(data.students);
        displayApplications(data.applications);

    } catch (error) {
        message.textContent =
            error.message || "Unable to load admin dashboard.";
    }
}

function displayStatistics(stats) {
    document.getElementById("totalStudents").textContent =
        stats.totalStudents;

    document.getElementById("totalApplications").textContent =
        stats.totalApplications;

    document.getElementById("pendingApplications").textContent =
        stats.pendingApplications;

    document.getElementById("approvedApplications").textContent =
        stats.approvedApplications;

    document.getElementById("rejectedApplications").textContent =
        stats.rejectedApplications;
}

function displayStudents(students) {
    const table = document.getElementById("studentsTable");
    table.replaceChildren();

    if (!students.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 3;
        cell.textContent = "No students registered yet.";
        row.appendChild(cell);
        table.appendChild(row);
        return;
    }

    students.forEach(student => {
        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent = student.name;

        const email = document.createElement("td");
        email.textContent = student.email;

        const date = document.createElement("td");
        date.textContent = new Date(
            student.created_at
        ).toLocaleDateString("en-IN");

        row.append(name, email, date);
        table.appendChild(row);
    });
}

function displayApplications(applications) {
    const table = document.getElementById("applicationsTable");
    table.replaceChildren();

    if (!applications.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 5;
        cell.textContent = "No applications submitted yet.";
        row.appendChild(cell);
        table.appendChild(row);
        return;
    }

    applications.forEach(app => {
        const row = document.createElement("tr");

        const student = document.createElement("td");
        student.textContent =
            `${app.student_name} (${app.student_email})`;

        const scholarship = document.createElement("td");
        scholarship.textContent = app.scholarship_name;

        const date = document.createElement("td");
        date.textContent = new Date(
            app.applied_at
        ).toLocaleDateString("en-IN");

        const status = document.createElement("td");
        status.textContent = app.status;

        const action = document.createElement("td");

        const select = document.createElement("select");

        ["Pending", "Approved", "Rejected"].forEach(value => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            select.appendChild(option);
        });

        select.value = app.status;

        const button = document.createElement("button");
        button.className = "btn";
        button.textContent = "Update";

        button.addEventListener("click", async () => {
            button.disabled = true;
            button.textContent = "Updating...";
            message.textContent = "";

            try {
                const { data, error } =
                    await supabase.functions.invoke("admin-update", {
                        body: {
                            applicationId: app.id,
                            status: select.value
                        }
                    });

                if (error) throw error;
                if (!data?.success) {
                    throw new Error(
                        data?.error || "Status update failed."
                    );
                }

                message.textContent =
                    "Application status updated successfully.";

                await loadAdminDashboard();

            } catch (error) {
                message.textContent =
                    error.message || "Unable to update status.";
                button.disabled = false;
                button.textContent = "Update";
            }
        });

        action.append(select, button);
        row.append(student, scholarship, date, status, action);
        table.appendChild(row);
    });
}

// Administrator logout.
document.getElementById("logoutBtn").addEventListener(
    "click",
    async event => {
        event.preventDefault();

        const { error } = await supabase.auth.signOut();

        if (error) {
            message.textContent = error.message;
            return;
        }

        window.location.href = "admin-login.html";
    }
);

loadAdminDashboard();
