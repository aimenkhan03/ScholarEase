
import { supabase } from "./supabase.js";

const form = document.getElementById("eligibilityForm");
const message = document.getElementById("message");

async function checkLogin() {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = "login.html";
        return;
    }

    const { data: student } = await supabase
        .from("students")
        .select("name")
        .eq("id", user.id)
        .single();

    if (student) {
        document.getElementById("name").value = student.name;
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    message.textContent = "";

    const name = document.getElementById("name").value.trim();
    const education = document.getElementById("education").value;
    const income = Number(document.getElementById("income").value);
    const category = document.getElementById("category").value;

    if (!name || name.length > 100 || !Number.isSafeInteger(income) || income < 0) {
        message.textContent = "Please enter valid details.";
        return;
    }

    const incomeLimits = {
        PUC: 150000,
        UG: 250000,
        PG: 200000
    };

    if (!Object.hasOwn(incomeLimits, education)) {
        message.textContent = "Please select a valid education level.";
        return;
    }

    if (!["General", "OBC", "SC", "ST", "Other"].includes(category)) {
        message.textContent = "Please select a valid category.";
        return;
    }

    const eligible = income <= incomeLimits[education];

    const result = eligible
        ? "Potential Match Found!"
        : "No Match Found";

    const explanation = eligible
        ? `Your annual family income is within the demonstration limit of ₹${incomeLimits[education].toLocaleString("en-IN")} for ${education}.`
        : `Your annual family income is above the demonstration limit of ₹${incomeLimits[education].toLocaleString("en-IN")} for ${education}.`;

    message.textContent =
        `${result} ${explanation} Category-specific scholarship conditions must also be checked against official guidelines. These are demonstration values, not official eligibility rules.`;

});

checkLogin();

document.getElementById("logoutBtn").addEventListener("click", async (event) => {
    event.preventDefault();

    const { error } = await supabase.auth.signOut();

    if (error) {
        message.textContent = error.message;
        return;
    }

    window.location.href = "login.html";
});
