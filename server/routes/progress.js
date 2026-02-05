const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Get user progress
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({
      subjectProgress: user.subjectProgress,
      preferredDifficulty: user.preferredDifficulty
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update preferred difficulty
router.put('/difficulty', auth, async (req, res) => {
  try {
    const { difficulty } = req.body;
    const user = await User.findById(req.userId);
    
    user.preferredDifficulty = difficulty;
    await user.save();
    
    res.json({ message: 'Difficulty updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;