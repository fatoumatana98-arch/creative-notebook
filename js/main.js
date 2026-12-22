
// ==========================
// Responsive Mobile Menu
// ==========================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");

if (menuToggle && navigation) {

    document.documentElement.classList.add("js-enabled");

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.textContent = isOpen ? "Close menu" : "Menu";

    });
}


// ==========================
// Interactive Notebook Preview
// ==========================

const methodSelect = document.querySelector("#method-select");
const notebookImage = document.querySelector("#notebook-image");
const methodTitle = document.querySelector("#method-title");
const methodDescription = document.querySelector("#method-description");
const methodBest = document.querySelector("#method-best");
const methodDownload = document.querySelector("#method-download");


// Note-taking method information

const notebookMethods = {

    cornell: {
        title: "Cornell Method",

        image: "images/cornell-notes.jpg",

        alt: "Cornell notes with cues, main notes, and summary",

        description: "Divide your notebook page into cues, main notes, and a summary to organize information and support active recall.",

        best: "Lectures, textbook notes, and exam preparation."
    },

    outline: {
        title: "Outlining Method",

        image: "images/outline-notes.jpg",

        alt: "Outline notes using numbered headings and indented supporting information",

        description: "Organize information using headings, subheadings, and indentation to establish a clear hierarchy.",

        best: "Structured subjects, lectures, and detailed explanations."
    },

    mindmap: {
        title: "Mind Mapping Method",

        image: "images/mind-map-notes.jpg",

        alt: "Mind map connecting six graphic design elements to a central topic",

        description: "Connect related ideas around a central topic to visualize relationships between concepts.",

        best: "Brainstorming, planning, and connecting ideas."
    },

    visual: {
        title: "Visual Note-Taking",

        image: "images/visual-notes.jpg",

        alt: "Visual notes containing diagrams, color swatches, and geometric illustrations",

        description: "Combine text, diagrams, shapes, and visual groupings to communicate information creatively.",

        best: "Visual explanations, creative learning, and reviewing concepts."
    }

};


// Update the notebook preview

if (
    methodSelect &&
    notebookImage &&
    methodTitle &&
    methodDescription &&
    methodBest &&
    methodDownload
) {

    methodSelect.addEventListener("change", function () {

        const selectedMethod = notebookMethods[methodSelect.value];

        if (!selectedMethod) {
            return;
        }

        notebookImage.src = selectedMethod.image;
        notebookImage.alt = selectedMethod.alt;

        methodTitle.textContent = selectedMethod.title;

        methodDescription.textContent = selectedMethod.description;

        methodBest.textContent = selectedMethod.best;

        methodDownload.href = selectedMethod.image;

    });

}

