// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const { UserModel } = require("../model/UserModel");

// const router = express.Router();
// const JWT_SECRET = process.env.JWT_SECRET || "yourSecretKey"; // set this in .env

// // Register
// router.post("/register", async (req, res) => {
//   const { email, password } = req.body;
//   const existing = await UserModel.findOne({ email });
//   if (existing) return res.status(400).send("User already exists");

//   const hashedPassword = await bcrypt.hash(password, 10);
//   const user = new UserModel({ email, password: hashedPassword });
//   await user.save();

//   res.status(201).send("User registered");
// });

// // Login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const user = await UserModel.findOne({ email });
//   if (!user) return res.status(400).send("Invalid credentials");

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(400).send("Invalid credentials");

//   const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "1h" });
//   res.json({ token });
// });

// module.exports = router;
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt =require("jsonwebtoken");
// CORRECTED: Import UserModel from the right file path
const { UserModel } = require("../schemas/UserSchema"); 

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "yourSecretKey";

// Register Route
router.post("/register", async (req, res) => {
  // Use a try...catch block for proper error handling
  try {
    // ADDED: Get the 'name' from the request body
    const { name, email, password } = req.body;

    // Check if the user already exists
    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      // FIXED: Send a JSON response with a clear error message
      return res.status(400).json({ error: "Email is already in use." });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user instance, including the name
    const user = new UserModel({
      name,
      email,
      password: hashedPassword,
    });

    // Save the new user to the database
    await user.save();

    // Send a success response
    res.status(201).json({ message: "User registered successfully!" });

  } catch (error) {
    // This will catch any unexpected server errors
    console.error("Error during registration:", error);
    res.status(500).json({ error: "An unexpected server error occurred." });
  }
});


// Login Route (with improved responses)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });

    if (!user) {
      // FIXED: Send JSON response
      return res.status(400).json({ error: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // FIXED: Send JSON response
      return res.status(400).json({ error: "Invalid email or password." });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "1h" });
    res.status(200).json({ token, message: "Login successful!" });

  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ error: "An unexpected server error occurred." });
  }
});

module.exports = router;