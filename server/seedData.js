const mongoose = require('mongoose');
const Question = require('./models/Question');

const sampleQuestions = [
  // Data Structures and Algorithms - Easy
  {
    subject: 'daa',
    difficulty: 'easy',
    level: 1,
    question: 'What is the time complexity of accessing an element in an array by index?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
    correctAnswer: 0,
    explanation: 'Array access by index is O(1) because we can directly calculate the memory address.',
    tags: ['arrays', 'time-complexity']
  },
  {
    subject: 'daa',
    difficulty: 'medium',
    level: 3,
    question: 'Which sorting algorithm has the best average-case time complexity?',
    options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
    correctAnswer: 1,
    explanation: 'Quick Sort has O(n log n) average-case time complexity, which is optimal for comparison-based sorting.',
    tags: ['sorting', 'algorithms']
  },
  
  // Operating Systems - Easy
  {
    subject: 'os',
    difficulty: 'easy',
    level: 1,
    question: 'What is a process in operating systems?',
    options: ['A program in execution', 'A file on disk', 'A CPU instruction', 'A memory location'],
    correctAnswer: 0,
    explanation: 'A process is a program in execution, including the program code, current activity, and allocated resources.',
    tags: ['processes', 'basics']
  },
  {
    subject: 'os',
    difficulty: 'medium',
    level: 3,
    question: 'Which scheduling algorithm can cause starvation?',
    options: ['Round Robin', 'FCFS', 'Priority Scheduling', 'SJF'],
    correctAnswer: 2,
    explanation: 'Priority scheduling can cause starvation when high-priority processes keep arriving, preventing low-priority processes from executing.',
    tags: ['scheduling', 'starvation']
  },
  
  // Database Management Systems - Easy
  {
    subject: 'dbms',
    difficulty: 'easy',
    level: 1,
    question: 'What does SQL stand for?',
    options: ['Structured Query Language', 'Simple Query Language', 'Standard Query Language', 'System Query Language'],
    correctAnswer: 0,
    explanation: 'SQL stands for Structured Query Language, used for managing and querying relational databases.',
    tags: ['sql', 'basics']
  },
  {
    subject: 'dbms',
    difficulty: 'medium',
    level: 3,
    question: 'Which normal form eliminates transitive dependencies?',
    options: ['1NF', '2NF', '3NF', 'BCNF'],
    correctAnswer: 2,
    explanation: 'Third Normal Form (3NF) eliminates transitive dependencies where non-key attributes depend on other non-key attributes.',
    tags: ['normalization', '3nf']
  },
  
  // Computer Networks - Easy
  {
    subject: 'networks',
    difficulty: 'easy',
    level: 1,
    question: 'What does HTTP stand for?',
    options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'HyperText Transport Protocol', 'High Text Transfer Protocol'],
    correctAnswer: 0,
    explanation: 'HTTP stands for HyperText Transfer Protocol, used for transferring web pages over the internet.',
    tags: ['http', 'protocols']
  },
  {
    subject: 'networks',
    difficulty: 'medium',
    level: 3,
    question: 'Which layer of the OSI model handles routing?',
    options: ['Physical Layer', 'Data Link Layer', 'Network Layer', 'Transport Layer'],
    correctAnswer: 2,
    explanation: 'The Network Layer (Layer 3) handles routing of packets between different networks using IP addresses.',
    tags: ['osi-model', 'routing']
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect('mongodb://localhost:27017/elera');
    await Question.deleteMany({});
    await Question.insertMany(sampleQuestions);
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();