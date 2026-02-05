const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  preferredDifficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard', 'expert'],
    default: 'easy'
  },
  subjectProgress: {
    daa: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    os: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    dbms: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    networks: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    cloud: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    iot: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    ai: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    fullstack: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    },
    cpp: {
      currentLevel: { type: Number, default: 1 },
      correctAnswers: { type: Number, default: 0 },
      totalAnswers: { type: Number, default: 0 },
      streak: { type: Number, default: 0 }
    }
  }
}, {
  timestamps: true
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('User', userSchema);