const fs = require("fs");
const path = require("path");

// Display the current directory of this script
console.log("Exercise Directory:", __dirname);

// Build the path to sample.txt
const filePath = path.join(__dirname, "sample.txt");

console.log("Sample File Path:", filePath);

// Display the file extension
const extension = path.extname(filePath);

console.log("File Extension:", extension);

// Read the file synchronously
const syncContent = fs.readFileSync(filePath, "utf8");

console.log("Synchronous File Content:", syncContent);

// Read the file asynchronously
fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err.message);
    return;
  }

  console.log("Asynchronous File Content:", data);
});

// Create a new file and write content into it
const outputPath = path.join(__dirname, "output.txt");

fs.writeFileSync(outputPath, "This file was created using fs.writeFileSync().");

console.log("Created Output File:", outputPath);
