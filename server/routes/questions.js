const express = require('express');
const Question = require('../models/Question');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Get adaptive question
router.get('/:subject', auth, async (req, res) => {
  try {
    const { subject } = req.params;
    const user = await User.findById(req.userId);
    
    const userProgress = user.subjectProgress[subject];
    const currentLevel = userProgress.currentLevel;
    
    // Determine difficulty based on user's performance and preference
    let difficulty = user.preferredDifficulty;
    
    // Adaptive logic: adjust difficulty based on recent performance
    if (userProgress.streak >= 3) {
      const difficulties = ['easy', 'medium', 'hard', 'expert'];
      const currentIndex = difficulties.indexOf(difficulty);
      if (currentIndex < difficulties.length - 1) {
        difficulty = difficulties[currentIndex + 1];
      }
    } else if (userProgress.streak <= -2) {
      const difficulties = ['easy', 'medium', 'hard', 'expert'];
      const currentIndex = difficulties.indexOf(difficulty);
      if (currentIndex > 0) {
        difficulty = difficulties[currentIndex - 1];
      }
    }

    const question = await Question.findOne({
      subject,
      difficulty,
      level: { $lte: currentLevel + 1, $gte: Math.max(1, currentLevel - 1) }
    });

    if (!question) {
      return res.status(404).json({ message: 'No questions found' });
    }

    res.json({
      id: question._id,
      question: question.question,
      options: question.options,
      difficulty: question.difficulty,
      level: question.level
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Submit answer
router.post('/submit', auth, async (req, res) => {
  try {
    const { questionId, selectedAnswer, subject } = req.body;
    
    const question = await Question.findById(questionId);
    const user = await User.findById(req.userId);
    
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    // Update user progress
    const subjectProgress = user.subjectProgress[subject];
    subjectProgress.totalAnswers += 1;
    
    if (isCorrect) {
      subjectProgress.correctAnswers += 1;
      subjectProgress.streak = Math.max(0, subjectProgress.streak) + 1;
      
      // Increase level if performance is good
      if (subjectProgress.streak >= 2 && subjectProgress.currentLevel < 10) {
        subjectProgress.currentLevel += 1;
      }
    } else {
      subjectProgress.streak = Math.min(0, subjectProgress.streak) - 1;
      
      // Decrease level if struggling
      if (subjectProgress.streak <= -2 && subjectProgress.currentLevel > 1) {
        subjectProgress.currentLevel -= 1;
      }
    }
    
    await user.save();
    
    res.json({
      correct: isCorrect,
      explanation: question.explanation,
      correctAnswer: question.correctAnswer,
      newLevel: subjectProgress.currentLevel,
      streak: subjectProgress.streak
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;