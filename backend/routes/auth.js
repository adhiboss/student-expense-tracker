const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Simple Login / Register for Demo
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    let user = await User.findOne({ username });
    
    // Auto-register if user doesn't exist for seamless demo experience
    if (!user) {
      user = new User({ username, password });
      await user.save();
      return res.status(201).json({ message: 'User created and logged in', user });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({ message: 'Login successful', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
