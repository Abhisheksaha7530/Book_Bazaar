const User = require("../models/user.model");

exports.register = async (req, res) => {
  try {
    const { 
      fullName, 
      email, 
      password, 
      userType,
      college,
      course,
      semester,
      phone,
      address,
      referralCode 
    } = req.body;
    
    console.log("Registration request:", req.body);

    // Validate required fields
    if (!fullName || !email || !password || !phone || !college || !course || !semester || !address) {
      return res.status(400).json({ 
        message: "Please provide all required fields" 
      });
    }

    // Check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Create new user
    user = await User.create({ 
      fullName,
      email, 
      password,
      userType: userType || 'buyer',
      college,
      course,
      semester,
      phone,
      address,
      referralCode: referralCode || null
    });

    // Generate token
    const token = user.generateToken();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType,
        college: user.college,
        course: user.course,
        semester: user.semester,
        phone: user.phone,
      },
      token,
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ 
      success: false,
      message: "Registration failed",
      error: err.message 
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    // Check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Create token
    const token = user.generateToken();

    res.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType,
        college: user.college,
        course: user.course,
        semester: user.semester,
      },
      token,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ 
      success: false,
      message: "Login failed",
      error: err.message 
    });
  }
};

// Logout controller
exports.logout = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Logout successful. Please remove the token from client storage."
    });
  } catch (err) {
    res.status(500).json({ 
      success: false,
      error: err.message 
    });
  }
};