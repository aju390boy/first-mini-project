const User = require('../models/User');

// 🔍 GET all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ isAdmin: false }); // don’t show admin in list
    res.json(users);
  } catch (err) {
    res.status(500).send('Error fetching users');
  }
};

// 🔍 SEARCH users by name (case-insensitive)
const searchUsers = async (req, res) => {
  const { username } = req.query;

  try {
    const users = await User.find({
      username: { $regex: username, $options: 'i' },
      isAdmin: false
    });

    res.json(users);
  } catch (err) {
    res.status(500).send('Search failed');
  }
};

// ➕ ADD user
const addUser = async (req, res) => {
  const { username, password } = req.body;

  try {
    const existing = await User.findOne({ username });

    if (existing) return res.status(400).send('User already exists');

    const newUser = new User({ username, password, isAdmin: false });
    await newUser.save();
    res.status(201).send('User added');
  } catch (err) {
    res.status(500).send('Error adding user');
  }
};

// 📝 UPDATE user
const updateUser = async (req, res) => {
  const { id } = req.params;
  const { username, password } = req.body;

  try {
    await User.findByIdAndUpdate(id, { username, password });
    res.send('User updated');
  } catch (err) {
    res.status(500).send('Update failed');
  }
};

// ❌ DELETE user
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    await User.findByIdAndDelete(id);
    res.send('User deleted');
  } catch (err) {
    res.status(500).send('Delete failed');
  }
};



export const adminController = {
  getAllUsers,
  searchUsers,
  addUser,
  deleteUser,
  updateUser
}