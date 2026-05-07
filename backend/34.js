/*
 * 34 - Basic Express Server Setup
 *
 * HOW TO RUN:
 * 1. Open terminal in the "backend" folder
 * 2. Run: npm install
 * 3. Run: node 34.js
 * 4. Console will print: "Welcome to NodeJS"
 * 5. Server runs on http://localhost:3000
 *
 * Dependencies: express
 */

const express=require('express');
const app=express();
app.use(express.json());
app.listen((3000),(req,res)=>{
    console.log(`Welcome to NodeJS`);
})