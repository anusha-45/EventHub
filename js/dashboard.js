
function updateDashboard() {



    const allEvents = [

        { category: "Technical Workshop" },

        { category: "Seminar" },

        { category: "Coding Competition" },

        { category: "Cultural Event" },

        { category: "Career Development" },

        { category: "Technical Workshop" }

    ];


    let registrations = [];

    try {

        registrations = JSON.parse(

            localStorage.getItem("eventhubRegistrations") || "[]"

        );

    } catch (error) {

        registrations = [];

    }


    const values = {

        homeEventCount: allEvents.length,

        homeRegCount: registrations.filter(

            item => item.status === "Registered"

        ).length,

        homeTechCount: allEvents.filter(

            item => item.category === "Technical Workshop"

        ).length,

        homeCultureCount: allEvents.filter(

            item => item.category === "Cultural Event"

        ).length

    };




    Object.keys(values).forEach(id => {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = values[id];

        }

    });

}



document.addEventListener(
    "DOMContentLoaded",
    updateDashboard
);



window.addEventListener(
    "storage",
    updateDashboard
);