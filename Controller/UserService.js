const userModel = require('../Model/UserModel');
const bcrypt = require("bcrypt");

// Create a new user
const createUser = async (req, res) => {
  try {
    const { name, email, gender, contact, password } = req.body;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    const contactexists = await userModel.findOne({ contact });
    if (contactexists) {
      return res.status(400).json({ message: 'Contact already exists' });
    }
   const passwordHash = await bcrypt.hash(password, 10);

   // Create a new user 
    const newUser = new userModel({
      name,
      email,
      gender,
      contact,
      password: passwordHash
    });
    const savedUser = await newUser.save();
    return res.status(201).json({ message: 'User created successfully', user: savedUser });

  } catch (error) {
    return res.status(500).json({ message: 'Error creating user' + error.message });
  }
};

// login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    return res.status(200).json({ message: 'Login successful', user });
  } catch (error) {
    return res.status(500).json({ message: 'Error logging in' + error.message });
  }
};

//Get User
const getUser = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching user' + error.message });
  }
};

module.exports = { createUser, loginUser, getUser };