const fs = require('fs');
const path = require('path');

const line = "The Roomba Brothers — hit single \"Suck It Up (Under the Couch)\"";

const outputDir = '/output';
const outPath = path.join(outputDir, 'entry.txt');
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outPath, line + '\n');
