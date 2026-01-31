export function modifyScript(originalText) {
    const intro = `
        This video explains the topic with added Indian context and analysis.
        `;

        const analysis = `
        In India, this topic impacts society differently due to population,
        economic structure, and cultural diversity.
        This analysis is added to make the content unique and informative.
        `;

        return `
        ${intro}

        ${originalText.slice(0, 1200)}

        ${analysis}

        Conclusion:
        Understanding this topic helps viewers make informed decisions.
    `;
}