
const events = [

    {
        id: 1,
        name: "Web Development Bootcamp",
        category: "Technical Workshop",
        date: "2026-12-05",
        time: "10:00 AM",
        venue: "Innovation Lab",
        fee: 100,
        description: "Build responsive websites and learn the fundamentals of modern front-end development.",
        image: "workshop",
        symbol: "⌘"
    },

    {
        id: 2,
        name: "Future of Artificial Intelligence",
        category: "Seminar",
        date: "2026-12-08",
        time: "11:00 AM",
        venue: "Main Auditorium",
        fee: 0,
        description: "Explore how artificial intelligence is changing industries, education and everyday life.",
        image: "seminar",
        symbol: "✧"
    },

    {
        id: 3,
        name: "CodeSprint 2026",
        category: "Coding Competition",
        date: "2026-12-12",
        time: "09:30 AM",
        venue: "Computer Centre",
        fee: 50,
        description: "Put your problem-solving skills to the test in an exciting team coding challenge.",
        image: "competition",
        symbol: "</>"
    },

    {
        id: 4,
        name: "Rhythm & Colours",
        category: "Cultural Event",
        date: "2026-12-16",
        time: "04:00 PM",
        venue: "Open Air Stage",
        fee: 0,
        description: "Celebrate campus talent with music, dance, art and performances from students.",
        symbol: "♫"
    },

    {
        id: 5,
        name: "Career Launchpad",
        category: "Career Development",
        date: "2026-12-19",
        time: "10:30 AM",
        venue: "Seminar Hall",
        fee: 0,
        description: "Get practical guidance on resumes, interviews, communication and career planning.",
        symbol: "↗"
    },

    {
        id: 6,
        name: "Cybersecurity Essentials",
        category: "Technical Workshop",
        date: "2026-12-22",
        time: "10:00 AM",
        venue: "Digital Learning Hub",
        fee: 150,
        description: "Understand common cyber threats and learn essential practices for safer systems.",
        symbol: "◈"
    }

];

function formatDate(dateString) {

    return new Date(dateString + "T00:00:00")
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });

}

function getEventCard(event) {

    const colorClass = "c" + ((event.id - 1) % 5 + 1);

    return `

    <article class="event-card">

        <div class="event-visual ${colorClass} ${event.image ? `has-image ${event.image}` : ""}">

            <span class="event-symbol">
                ${event.symbol}
            </span>

            <span class="category-tag">
                ${event.category}
            </span>

        </div>


        <div class="event-body">

            <h3>${event.name}</h3>

            <p class="event-description">
                ${event.description}
            </p>

            <div class="event-meta">

                <span>
                    ▦ ${formatDate(event.date)}
                </span>

                <span>
                    ⌖ ${event.venue}
                </span>

            </div>


            <div class="event-bottom">

                <span class="fee">

                    ${event.fee === 0 ? "Free" : "₹" + event.fee}

                </span>


                <div class="card-actions">

                    <button
                        class="small-btn"
                        onclick="showEventDetails(${event.id})"
                    >
                        Details
                    </button>


                    <a
                        class="small-btn solid"
                        href="registrations.html?event=${event.id}"
                    >
                        Register
                    </a>

                </div>

            </div>

        </div>

    </article>

    `;

}

function renderEvents(list, targetId) {

    const target = document.getElementById(targetId);

    if (target) {

        target.innerHTML = list.map(getEventCard).join("");

    }

}

function filterEvents() {

    const search = document
        .getElementById("eventSearch")
        .value.toLowerCase()
        .trim();

    const category = document
        .getElementById("categoryFilter")
        .value;


    const filtered = events.filter(event =>

        event.name.toLowerCase().includes(search) &&

        (category === "All" || event.category === category)

    );


    renderEvents(filtered, "allEvents");


    document.getElementById("eventResultCount").textContent =
        `${filtered.length} events found`;


    document.getElementById("noEvents")
        .classList.toggle("hidden", filtered.length !== 0);

}

function showEventDetails(id) {

    const event = events.find(item => item.id === id);

    if (!event) return;


    document.getElementById("modalContent").innerHTML = `

        <p class="eyebrow">
            ${event.category}
        </p>

        <h2 id="modalTitle">
            ${event.name}
        </h2>

        <p>
            ${event.description}
        </p>

        <div class="modal-detail">

            <span>📅 ${formatDate(event.date)}</span>

            <span>◷ ${event.time}</span>

            <span>⌖ ${event.venue}</span>

            <span>
                ${event.fee === 0 ? "Free" : "₹" + event.fee}
            </span>

        </div>

        <a
            class="btn btn-primary"
            href="registrations.html?event=${event.id}"
        >
            Register for this event →
        </a>

    `;


    document.getElementById("eventModal")
        .classList.remove("hidden");

}

function closeEventModal() {

    document.getElementById("eventModal")
        .classList.add("hidden");

}

document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("allEvents")) {

        filterEvents();

    }

    if (document.getElementById("featuredEvents")) {

        renderEvents(events.slice(0, 3), "featuredEvents");

    }

});


window.addEventListener("click", function (e) {

    const modal = document.getElementById("eventModal");

    if (modal && e.target === modal) {

        closeEventModal();

    }

});
