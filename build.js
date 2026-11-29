// Netlify build helper: creates photos.json from files in the photos folder.
const fs = require("fs");
const path = require("path");

const photosDir = path.join(__dirname, "photos");
const outputFile = path.join(__dirname, "photos.json");
const allowed = /\.(jpe?g|png|webp|gif|tiff?)$/i;

if (!fs.existsSync(photosDir)) {
  fs.mkdirSync(photosDir, { recursive: true });
}

const photos = fs.readdirSync(photosDir, { withFileTypes: true })
  .filter(entry => entry.isFile() && allowed.test(entry.name))
  .map(entry => entry.name)
  .sort((a, b) => a.localeCompare(b));

fs.writeFileSync(outputFile, JSON.stringify(photos, null, 2) + "\n");
console.log(`Generated photos.json with ${photos.length} photo(s).`);
