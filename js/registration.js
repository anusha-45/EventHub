
const registrationEvents = [

    { id: 1, name: "Web Development Bootcamp" },

    { id: 2, name: "Future of Artificial Intelligence" },

    { id: 3, name: "CodeSprint 2026" },

    { id: 4, name: "Rhythm & Colours" },

    { id: 5, name: "Career Launchpad" },

    { id: 6, name: "Cybersecurity Essentials" }

];

const STORAGE_KEY = "eventhubRegistrations";

function getRegistrations() {

    return JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

}

function saveRegistrations(items) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
    );

}
function showError(id, message) {

    document.getElementById(id).textContent = message;

}

function clearErrors() {

    document.querySelectorAll(".error").forEach(el => {

        el.textContent = "";

    });

}
function makeRegistrationId() {

    return "EH" +
        Date.now().toString().slice(-8) +
        Math.floor(Math.random() * 90 + 10);

}

function displayRegistrationTable() {

    const tbody = document.getElementById("registrationTable");

    if (!tbody) return;


    const list = getRegistrations();


    tbody.innerHTML = list.length ?

        list.map(reg => `

        <tr>

            <td>${reg.id}</td>

            <td>${escapeHTML(reg.name)}</td>

            <td>${escapeHTML(reg.email)}</td>

            <td>${escapeHTML(reg.eventName)}</td>

            <td>${reg.registrationDate}</td>

            <td>

                <span class="status ${reg.status === "Cancelled" ? "cancelled" : ""}">

                    ${reg.status}

                </span>

            </td>

            <td>

                <button
                    class="action-btn"
                    onclick="viewRegistration('${reg.id}')"
                >
                    View
                </button>

                ${reg.status === "Registered" ?

                    `<button
                        class="action-btn cancel"
                        onclick="cancelRegistration('${reg.id}')"
                    >
                        Cancel
                    </button>`

                    : "—"
                }

            </td>

        </tr>

        `).join("")

        : "";


    document.getElementById("noRegistrations")
        .classList.toggle("hidden", list.length > 0);

}


function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, ch => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    }[ch]));

}

function viewRegistration(id) {

    const reg = getRegistrations()
        .find(item => item.id === id);

    if (!reg) return;


    document.getElementById("registrationModalContent").innerHTML = `

        <p class="eyebrow">
            REGISTRATION DETAILS
        </p>

        <h2>${escapeHTML(reg.name)}</h2>

        <div class="modal-detail">

            <span><b>ID:</b> ${reg.id}</span>

            <span><b>Event:</b> ${escapeHTML(reg.eventName)}</span>

            <span><b>Email:</b> ${escapeHTML(reg.email)}</span>

            <span><b>Mobile:</b> ${escapeHTML(reg.mobile)}</span>

            <span><b>Department:</b> ${escapeHTML(reg.department)}</span>

            <span><b>Status:</b> ${reg.status}</span>

        </div>

        <p>
            <b>Interests:</b>
            ${reg.interests.map(escapeHTML).join(", ")}
        </p>

        <p>
            <b>Comments:</b>
            ${escapeHTML(reg.comments || "None")}
        </p>

    `;


    document.getElementById("registrationModal")
        .classList.remove("hidden");

}

function closeRegistrationModal() {

    document.getElementById("registrationModal")
        .classList.add("hidden");

}

function cancelRegistration(id) {

    if (!confirm("Are you sure you want to cancel this registration?")) {

        return;

    }


    const list = getRegistrations();

    const item = list.find(reg => reg.id === id);


    if (item) {

        item.status = "Cancelled";

        saveRegistrations(list);

        displayRegistrationTable();

        updateDashboard();

        alert("Registration cancelled successfully.");

    }

}

function updateDashboard() {

    const list = getRegistrations();

    const element = document.getElementById("homeRegCount");

    if (element) {

        element.textContent =
            list.filter(r => r.status === "Registered").length;

    }

}

document.addEventListener("DOMContentLoaded", function () {

    const select = document.getElementById("selectedEvent");

    if (!select) return;

    registrationEvents.forEach(event => {

        const option = document.createElement("option");

        option.value = event.id;

        option.textContent = event.name;

        select.appendChild(option);

    });

    const requested = new URLSearchParams(location.search).get("event");

    if (requested) {

        select.value = requested;

    }


    displayRegistrationTable();

    document.getElementById("registrationForm")
        .addEventListener("submit", function (event) {

            event.preventDefault();

            clearErrors();

            const name = document
                .getElementById("fullName")
                .value.trim();

            const email = document
                .getElementById("email")
                .value.trim();

            const mobile = document
                .getElementById("mobile")
                .value.trim();


            const gender = document
                .querySelector('input[name="gender"]:checked')?.value || "";


            const department = document
                .getElementById("department").value;

            const year = document
                .getElementById("year").value;

            const eventId = select.value;


            const interests = [

                ...document.querySelectorAll(
                    'input[name="interest"]:checked'
                )

            ].map(item => item.value);


            let valid = true;


            if (name.length < 3) {

                showError(
                    "nameError",
                    "Name must contain at least 3 characters."
                );

                valid = false;

            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

                showError(
                    "emailError",
                    "Enter a valid email address."
                );

                valid = false;

            }

            if (!/^\d{10}$/.test(mobile)) {

                showError(
                    "mobileError",
                    "Mobile number must contain exactly 10 digits."
                );

                valid = false;

            }
            if (!gender) {

                showError(
                    "genderError",
                    "Please select your gender."
                );

                valid = false;

            }

            if (!department) {

                showError(
                    "departmentError",
                    "Please select your department."
                );

                valid = false;

            }

            if (!year) {

                showError(
                    "yearError",
                    "Please select your year of study."
                );

                valid = false;

            }


            if (!eventId) {

                showError(
                    "eventError",
                    "Please select an event."
                );

                valid = false;

            }

            if (!interests.length) {

                showError(
                    "interestError",
                    "Select at least one area of interest."
                );

                valid = false;

            }

            if (!valid) return;


            const selected = registrationEvents.find(

                item => item.id === Number(eventId)

            );


            const registration = {

                id: makeRegistrationId(),

                name: name,

                email: email,

                mobile: mobile,

                gender: gender,

                department: department,

                year: year,

                eventName: selected.name,

                eventId: Number(eventId),

                interests: interests,

                comments: document
                    .getElementById("comments")
                    .value.trim(),

                registrationDate: new Date()
                    .toLocaleDateString("en-IN"),

                status: "Registered"

            };


            const list = getRegistrations();

            list.push(registration);

            saveRegistrations(list);


            document.getElementById("formMessage").innerHTML = `

                <span style="color:green">

                    ✓ Registration successful!

                    Your registration ID is

                    <b>${registration.id}</b>.

                </span>

            `;


            document.getElementById("registrationForm").reset();

            displayRegistrationTable();

            updateDashboard();

            document.getElementById("my-registrations")
                .scrollIntoView({ behavior: "smooth" });

        });


    const modal = document.getElementById("registrationModal");

    modal.addEventListener("click", function (e) {

        if (e.target === modal) {

            closeRegistrationModal();

        }

    });

});