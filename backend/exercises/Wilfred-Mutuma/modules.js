// Week 10 - Node.js Built-in Modules
// Wilfred Mutuma

const fs = require("fs");
const path = require("path");

console.log("=== Node.js Built-in Modules ===");

// Current directory of this script
console.log("Exercise Directory:", __dirname);

// Build the path to sample.txt
const samplePath = path.join(__dirname, "sample.txt");

console.log("Sample File Path:", samplePath);

// Check if the file exists
if (fs.existsSync(samplePath)) {
  console.log("\nFile exists!");

  // Read the file
  const content = fs.readFileSync(samplePath, "utf8");

  console.log("\nFile Contents:");
  console.log(content);

  // Get file extension
  console.log("File Extension:", path.extname(samplePath));

  // Create a new output file
  const outputPath = path.join(__dirname, "output.txt");

  fs.writeFileSync(outputPath, "File created successfully using Node.js fs module!");

  console.log("\nOutput file created:", outputPath);
} else {
  console.log("Sample file was not found.");
}