const User = require("../Model/Model")
const jwt = require("jsonwebtoken");

// @desc Register user
// @route POST /api/auth/signup
const SignUp = async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Save user
    const newUser = new User({ name, email, password });
    await newUser.save();

    // JWT token
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      "secretkey123", // ✅ ENV variable use karein
      { expiresIn: "1h" }
    );

    res.status(201).json({
      message: "User registered successfully",
      user: { id: newUser._id, name: newUser.name, email: newUser.email },
      token,
    });
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

module.exports =SignUp