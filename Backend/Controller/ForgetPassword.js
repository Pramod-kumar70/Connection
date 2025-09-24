const User = require("../Model/Model");
const jwt = require("jsonwebtoken");

// Forget Password
const forgetPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Generate reset token
    const resetToken = jwt.sign({ id: user._id }, "secretkey123", { expiresIn: "15m" });

    // Save token & expiry
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;
    await user.save();

    res.status(200).json({ message: "Reset token generated successfully", resetToken });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Reset Password


module.exports = { forgetPassword };
