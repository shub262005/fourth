/*
 * 35 - Express Routing (GET Routes)
 *
 * HOW TO RUN:
 * 1. Open terminal in the "backend" folder
 * 2. Run: npm install
 * 3. Run: node 35.js
 * 4. Server runs on http://localhost:3000
 *
 * TEST ROUTES (open in browser):
 *   GET http://localhost:3000/         -> "Welcome to Home Page"
 *   GET http://localhost:3000/about    -> "Welcome to About Page"
 *   GET http://localhost:3000/contact  -> "Welcome to Contact Page"
 *
 * Dependencies: express
 */

// server.js

const express = require("express");

const app = express();
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Home Page");
});


// About Route
app.get("/about", (req, res) => {
  res.send("Welcome to About Page");
});


// Contact Route
app.get("/contact", (req, res) => {
  res.send("Welcome to Contact Page");
});


// Server Port
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});