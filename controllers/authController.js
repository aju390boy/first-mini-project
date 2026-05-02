import User from "../models/User.js"
// Signup user
export const signup = async (req, res) => {
  const { txt, email, broj, pswd } = req.body;

  if(!txt || !email || !broj || !pswd){
    return res.status(400).json({success: false, message: "All fields are required!"});
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ success: false, message: "User already exists. Please log in." });
    }

    const newUser = new User({
      username: txt,
      email,
      mobile: broj,
      password: pswd,
    });

    await newUser.save();
    res.json({ success: true, message: "Signup successful", newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error signing up user." });
  }
};


// Login user
export const login = async (req, res) => {
  const { email, pswd } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.json({ success: false, message: "User not found. Please sign up first!" });
    }

    if (user.password !== pswd) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    // Set session if needed
    req.session.user = {
      id: user._id,
      email: user.email,
      isAdmin: user.isAdmin,
    };

  // Admin redirect
  if (user.isAdmin) {
    return res.json({
      success: true,
      message: "Admin Login Successful",
      redirectUrl: "/public/pages/admin.html",
    });
  }
    res.json({ success: true, message: "Login successful", isAdmin: user.isAdmin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Login error" });
  }
};


// Logout user
export const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
};
