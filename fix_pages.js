import * as fs from 'fs';

// Fix FlatForSale.jsx
const flatFile = 'C:/Users/KSHITU/Desktop/Antigraviti/Propertyujjain/src/pages/FlatForSale.jsx';
const flatContent = fs.readFileSync(flatFile, 'utf8');
const flatLines = flatContent.split(/\r?\n/);
const flatFixed = [...flatLines.slice(0, 267), ...flatLines.slice(454)].join('\n');
fs.writeFileSync(flatFile, flatFixed);
console.log('Fixed FlatForSale.jsx');

// Fix PropertyForSale.jsx
const propFile = 'C:/Users/KSHITU/Desktop/Antigraviti/Propertyujjain/src/pages/PropertyForSale.jsx';
const propContent = fs.readFileSync(propFile, 'utf8');
const propLines = propContent.split(/\r?\n/);

// The file seems to have a markdown code block starting at line 189
// The actual whole valid code starts at line 190 and is indented by 16 spaces
const validPropLines = propLines.slice(189).map(line => {
    return line.startsWith('                ') ? line.substring(16) : line;
});
fs.writeFileSync(propFile, validPropLines.join('\n'));
console.log('Fixed PropertyForSale.jsx');
