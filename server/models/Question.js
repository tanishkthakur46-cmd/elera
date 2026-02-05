const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
    enum: ['daa', 'os', 'dbms', 'networks', 'cloud', 'iot', 'ai', 'fullstack', 'cpp']
  },
  difficulty: {
    type: String,
    required: true,
    enum: ['easy', 'medium', 'hard', 'expert']
  },
  level: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  question: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswer: {
    type: Number,
    required: true,
    min: 0,
    max: 3
  },
  explanation: {
    type: String,
    required: true
  },
  tags: [String]
}, {
  timestamps: true
});

module.exports = mongoose.model('Question', questionSchema);