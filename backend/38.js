/*
 * 38 - Express + MongoDB Connection
 *
 * PREREQUISITES:
 * - MongoDB must be installed and running locally
 * - Start MongoDB service: mongod (in a separate terminal)
 *
 * HOW TO RUN:
 * 1. Open terminal in the "backend" folder
 * 2. Run: npm install
 * 3. Make sure MongoDB is running on localhost:27017
 * 4. Run: node 38.js
 * 5. Server runs on http://localhost:3000
 * 6. Console prints: "MongoDB Connected"
 *
 * TEST ROUTES (open in browser):
 *   GET http://localhost:3000/  -> "MongoDB Connected Successfully"
 *
 * Dependencies: express, mongoose
 */

const express = require("express");
const mongoose = require("mongoose");

const app = express();


// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/studentdb")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("Connection Error:", err);
});


// Home Route
app.get("/", (req, res) => {
    res.send("MongoDB Connected Successfully");
});


// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});