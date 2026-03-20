import fs from 'fs';

const file = 'src/pages/Home.jsx';
let content = fs.readFileSync(file, 'utf-8');

const regex = /\n\n\s*\{\/\*\s*──\s*MARKET INSIGHTS SECTION\s*──\s*\*\/.*?<\/section>\s*$/s;

const match = content.match(regex);
if (match) {
    const floatingJSX = match[0];
    // Remove it from the end of the file
    content = content.replace(regex, '');

    // Inject it right before </>
    content = content.replace(/\s*<\/>\s*\);\s*\}\s*$/s, `\n${floatingJSX}\n        </>\n    );\n}\n`);

    fs.writeFileSync(file, content);
    console.log("Successfully moved MARKET INSIGHTS SECTION inside the Home return block.");
} else {
    console.log("Could not find the floating MARKET INSIGHTS SECTION at the end of Home.jsx");
}
