
// HISTORICAL EVENTS

const events = [

    {
        period: "ANCIENT TIMES",
        title: "Early Trade and Cultural Exchange",

        description:
            "Early civilizations connected through trade routes such as the Silk Road. Merchants exchanged goods, ideas, technologies, and cultural practices between different regions.",

        importance:
            "These early connections helped establish relationships between distant societies and became an important foundation for globalization."
    },

    {
        period: "1400s–1600s",
        title: "The Age of Exploration",

        description:
            "European explorers traveled across oceans in search of new trade routes, resources, and territories. These voyages connected Europe, Asia, Africa, and the Americas.",

        importance:
            "Exploration expanded international trade and cultural exchanges, although it also led to colonization and the exploitation of many communities."
    },

    {
        period: "1700s–1800s",
        title: "The Industrial Revolution",

        description:
            "The Industrial Revolution introduced machines, factories, and new transportation systems. Production became faster, while steamships and railways improved the movement of goods and people.",

        importance:
            "Industrialization increased international trade and made connections between countries faster and more efficient."
    },

    {
        period: "1900s",
        title: "Growth of International Cooperation",

        description:
            "During the 20th century, international trade expanded and countries established organizations to encourage cooperation. After World War II, institutions such as the United Nations were established.",

        importance:
            "International organizations and agreements helped countries cooperate on economic, political, and social issues."
    },

    {
        period: "1990s",
        title: "The Rise of the Internet",

        description:
            "The expansion of the internet and digital technology transformed global communication. People could exchange information and communicate across countries more easily.",

        importance:
            "The internet accelerated globalization by connecting businesses, communities, and individuals around the world."
    },

    {
        period: "2000s–PRESENT",
        title: "Modern Globalization",

        description:
            "Digital platforms, social media, international businesses, and advanced transportation continue to connect people and countries. Information, products, and services can now move across borders more easily.",

        importance:
            "Modern globalization creates new opportunities for communication, education, business, and cultural exchange while also presenting challenges such as inequality and environmental concerns."
    }

];


// GET HTML ELEMENTS

const timelineItems = document.querySelectorAll(".timeline-item");

const eventPeriod = document.getElementById("event-period");
const eventTitle = document.getElementById("event-title");
const eventDescription = document.getElementById("event-description");
const eventImportance = document.getElementById("event-importance");

const previousButton = document.getElementById("prev-btn");
const nextButton = document.getElementById("next-btn");


// CURRENT EVENT INDEX

let currentIndex = 0;


// DISPLAY SELECTED EVENT

function showEvent(index) {

    // Get the selected event
    const event = events[index];

    // Change the displayed information
    eventPeriod.textContent = event.period;
    eventTitle.textContent = event.title;
    eventDescription.textContent = event.description;
    eventImportance.textContent = event.importance;

    // Update current index
    currentIndex = index;

    // Update active timeline button
    timelineItems.forEach((item, i) => {

        item.classList.toggle("active", i === index);

        item.setAttribute(
            "aria-pressed",
            i === index ? "true" : "false"
        );

    });

    // Disable buttons when necessary
    previousButton.disabled = index === 0;
    nextButton.disabled = index === events.length - 1;

}


// CLICK TIMELINE PERIODS

timelineItems.forEach((item) => {

    item.addEventListener("click", () => {

        const index = Number(item.dataset.index);

        showEvent(index);

    });

});


// PREVIOUS BUTTON

previousButton.addEventListener("click", () => {

    if (currentIndex > 0) {

        showEvent(currentIndex - 1);

    }

});


// NEXT BUTTON

nextButton.addEventListener("click", () => {

    if (currentIndex < events.length - 1) {

        showEvent(currentIndex + 1);

    }

});


// DISPLAY FIRST EVENT WHEN PAGE LOADS

showEvent(0);
