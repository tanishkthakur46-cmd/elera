const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const path = require('path');
const { users, questions } = require('./mockData');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = 'elera-secret';

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../client/build')));

// Auth middleware
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Helper function to create default user progress
const createDefaultProgress = () => ({
  daa: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  os: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  dbms: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  networks: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  cloud: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  iot: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  ai: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  fullstack: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 },
  cpp: { currentLevel: 1, correctAnswers: 0, totalAnswers: 0, streak: 0 }
});

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Check if user exists
    for (let [id, user] of users) {
      if (user.email === email || user.username === username) {
        return res.status(400).json({ message: 'User already exists' });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const userId = Date.now().toString();
    
    const newUser = {
      id: userId,
      username,
      email,
      password: hashedPassword,
      preferredDifficulty: 'easy',
      subjectProgress: createDefaultProgress()
    };
    
    users.set(userId, newUser);

    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      token,
      user: {
        id: userId,
        username,
        email,
        preferredDifficulty: 'easy',
        subjectProgress: newUser.subjectProgress
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    let foundUser = null;
    for (let [id, user] of users) {
      if (user.email === email) {
        foundUser = user;
        break;
      }
    }
    
    if (!foundUser || !(await bcrypt.compare(password, foundUser.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: foundUser.id }, JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: {
        id: foundUser.id,
        username: foundUser.username,
        email: foundUser.email,
        preferredDifficulty: foundUser.preferredDifficulty,
        subjectProgress: foundUser.subjectProgress
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Question Routes
app.get('/api/questions/:subject', auth, (req, res) => {
  try {
    const { subject } = req.params;
    const user = users.get(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const userProgress = user.subjectProgress[subject];
    const currentLevel = userProgress.currentLevel;
    
    // Find questions for this subject
    const subjectQuestions = questions.filter(q => q.subject === subject);
    
    if (subjectQuestions.length === 0) {
      return res.status(404).json({ message: 'No questions found' });
    }
    
    // Get a random question (in a real app, you'd implement smarter selection)
    const randomQuestion = subjectQuestions[Math.floor(Math.random() * subjectQuestions.length)];

    res.json({
      id: randomQuestion.id,
      question: randomQuestion.question,
      options: randomQuestion.options,
      difficulty: randomQuestion.difficulty,
      level: randomQuestion.level
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/questions/submit', auth, (req, res) => {
  try {
    const { questionId, selectedAnswer, subject } = req.body;
    
    const question = questions.find(q => q.id === questionId);
    const user = users.get(req.userId);
    
    if (!question || !user) {
      return res.status(404).json({ message: 'Question or user not found' });
    }
    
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

// Progress Routes
app.get('/api/progress', auth, (req, res) => {
  try {
    const user = users.get(req.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({
      subjectProgress: user.subjectProgress,
      preferredDifficulty: user.preferredDifficulty
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put('/api/progress/difficulty', auth, (req, res) => {
  try {
    const { difficulty } = req.body;
    const user = users.get(req.userId);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    user.preferredDifficulty = difficulty;
    
    res.json({ message: 'Difficulty updated successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Elera Production Server running on port ${PORT}`);
  console.log(`📚 Frontend and API ready at http://localhost:${PORT}`);
  console.log(`🎓 9 subjects with 106 adaptive learning questions!`);
});