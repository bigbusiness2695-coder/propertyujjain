import fs from 'fs';
import path from 'path';

const files = [
    'src/pages/AreaRates.jsx',
    'src/pages/ColoniserDetail.jsx',
    'src/pages/ColonisersHub.jsx',
    'src/pages/Colony.jsx',
    'src/pages/ColonyPage.jsx',
    'src/pages/Contact.jsx',
    'src/pages/InvestmentGuide.jsx',
    'src/pages/PlotForSale.jsx',
    'src/pages/PricePrediction.jsx'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // We are looking for the 'MARKET INSIGHTS SECTION' sitting AFTER the final export boundary closing tags.
    // E.g.: 
    //         </>
    //     );
    // }
    // {/* ── MARKET INSIGHTS SECTION ── */}
    // <section>...</section>

    // Use a precise regex to match from the closing fragment all the way to the end of the file.
    let match = content.match(/(\s*<\/>\s*\);\s*\})(.*)$/s);

    if (match && match[2].trim().length > 0) {
        console.log("Fixing float in " + file);
        const closingTags = match[1]; // e.g. "    </>\n    );\n}"
        const floatingJSX = match[2]; // the floating section

        // Remove the closing tags + floating JSX from the content
        content = content.replace(/(\s*<\/>\s*\);\s*\})(.*)$/s, '');

        // Append the floating JSX first, then the closing tags (</> ); })
        content += "\n" + floatingJSX.trim() + "\n        " + "</>\n    );\n}\n";

        fs.writeFileSync(file, content);
    } else {
        console.log("No float found after </> in " + file);
    }
});
