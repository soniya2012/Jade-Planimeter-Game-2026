
const JadeHelp = {
    sections: [
        {
            title: "Getting Started",
            content: "Choose a level and explore the coordinate grid."
        },
        {
            title: "Plotting Points",
            content: "Select at least three points to form a polygon."
        },
        {
            title: "Polygon Area",
            content: "Use the Shoelace Formula to calculate the area."
        },
        {
            title: "Completing Levels",
            content: "Submit your answer and check your result."
        }
    ],

    getAllSections() {
        return this.sections;
    },

    getSection(index) {
        return this.sections[index] || null;
    },

    search(keyword) {
        const query = keyword.toLowerCase();

        return this.sections.filter(section =>
            section.title.toLowerCase().includes(query) ||
            section.content.toLowerCase().includes(query)
        );
    }
};

console.log("Jade Help Module Loaded!");
