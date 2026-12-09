
import { supabase } from "./js/supabase.js";

const schemes = [
    {
        name: "National Scholarship Portal",
        description: "Central and state government scholarship opportunities for eligible students.",
        education: ["School", "PUC", "UG", "PG"],
        category: "Government",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "AICTE Scholarship",
        description: "Financial assistance opportunities for students pursuing technical education.",
        education: ["UG"],
        category: "Technical Education",
        link: "https://www.aicte-india.org/"
    },
    {
        name: "Karnataka SSP Scholarship",
        description: "Karnataka state scholarship programmes for eligible students.",
        education: ["School", "PUC", "UG", "PG"],
        category: "State Government",
        link: "https://ssp.postmatric.karnataka.gov.in/"
    },
    {
        name: "Central Sector Scholarship (PM-USP CSSS)",
        description: "Scholarship scheme for eligible college and university students.",
        education: ["UG", "PG"],
        category: "Central Government",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "Post-Matric Scholarship",
        description: "Financial assistance for eligible students studying after matriculation.",
        education: ["PUC", "UG", "PG"],
        category: "Post-Matric",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "Pre-Matric Scholarship",
        description: "Scholarship opportunities for eligible students studying before matriculation.",
        education: ["School"],
        category: "Pre-Matric",
        link: "https://scholarships.gov.in/"
    },
    {
        name: "AICTE Pragati Scholarship",
        description: "Scholarship programme supporting eligible girl students in technical education.",
        education: ["UG"],
        category: "Technical Education",
        link: "https://www.aicte-india.org/"
    }
];

const searchInput = document.getElementById("search");
const educationFilter = document.getElementById("educationFilter");
const schemeList = document.getElementById("schemeList");
const message = document.getElementById("message");

function displaySchemes() {
    const searchText = searchInput.value.trim().toLowerCase();
    const selectedEducation = educationFilter.value;

    const filteredSchemes = schemes.filter(scheme => {
        const matchesSearch =
            scheme.name.toLowerCase().includes(searchText) ||
            scheme.description.toLowerCase().includes(searchText) ||
            scheme.category.toLowerCase().includes(searchText);

        const matchesEducation =
            selectedEducation === "all" ||
            scheme.education.includes(selectedEducation);

        return matchesSearch && matchesEducation;
    });

    schemeList.replaceChildren();

    if (filteredSchemes.length === 0) {
        message.textContent = "No scholarships found. Try another search.";
        return;
    }

    message.textContent = `${filteredSchemes.length} scholarship(s) found.`;

    filteredSchemes.forEach(scheme => {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = scheme.name;

        const description = document.createElement("p");
        description.textContent = scheme.description;

        const category = document.createElement("p");
        category.textContent = `Category: ${scheme.category}`;

        const education = document.createElement("p");
        education.textContent =
            `Education: ${scheme.education.join(", ")}`;

        const link = document.createElement("a");
        link.href = scheme.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Visit Official Website";
        link.className = "btn";
        link.style.marginTop = "15px";

        card.append(title, description, category, education, link);
        schemeList.appendChild(card);
    });
}

searchInput.addEventListener("input", displaySchemes);
educationFilter.addEventListener("change", displaySchemes);

document.getElementById("logoutBtn").addEventListener("click", async event => {
    event.preventDefault();

    const { error } = await supabase.auth.signOut();

    if (error) {
        message.textContent = error.message;
        return;
    }

    window.location.href = "login.html";
});

async function checkLogin() {
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = "login.html";
        return;
    }

    displaySchemes();
}

checkLogin();
