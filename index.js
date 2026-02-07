const express = require("express");
const path = require("path");

const app = express();

// Render provides PORT automatically
const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Test API route
app.get("/api", (req, res) => {
  res.json({ message: "Render deployment successful 🚀" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
