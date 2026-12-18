const fs = require("fs");
const path = require("path");

const output = process.env.BUILD_PATH || "build";
fs.copyFileSync("src/data/pages.json", path.join(output, "pages.json"));
fs.copyFileSync(".htaccess", path.join(output, ".htaccess"));
fs.mkdirSync(path.join(output, "static/media"), { recursive: true });
fs.copyFileSync("src/data/FbLogo.png", path.join(output, "static/media/FbLogo.png"));
