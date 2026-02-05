# Elera - Adaptive Learning Platform

Elera is an intelligent adaptive learning platform designed specifically for computer science students. It uses adaptive algorithms to adjust question difficulty based on user performance, providing a personalized learning experience.

## 🚀 Features

- **Adaptive Learning Algorithm**: Questions automatically adjust to your skill level
- **Multiple CS Subjects**: Data Structures & Algorithms, Operating Systems, Database Management, Computer Networks
- **Difficulty Levels**: Easy, Medium, Hard, Expert - choose your preferred starting level
- **Progress Tracking**: Monitor your improvement with detailed analytics
- **Streak System**: Build learning momentum with streak tracking
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Real-time Feedback**: Instant explanations for every question

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **CSS3** - Custom styling with gradients and animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd elera-learning-platform
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   npm install

   # Install client dependencies
   cd client
   npm install
   cd ..
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/elera
   JWT_SECRET=your-secret-key-here
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system:
   ```bash
   # For macOS with Homebrew
   brew services start mongodb-community

   # For Ubuntu/Linux
   sudo systemctl start mongod

   # For Windows
   net start MongoDB
   ```

5. **Seed the database with sample questions**
   ```bash
   node server/seedData.js
   ```

6. **Start the application**
   ```bash
   # Development mode (runs both server and client)
   npm run dev

   # Or run separately:
   # Terminal 1 - Backend
   npm run server

   # Terminal 2 - Frontend
   npm run client
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🎯 How It Works

### Adaptive Learning Algorithm

Elera uses a sophisticated adaptive learning system:

1. **Initial Assessment**: Users choose their preferred difficulty level
2. **Performance Tracking**: System monitors correct/incorrect answers and response patterns
3. **Dynamic Adjustment**: 
   - Correct streak of 3+ → Increase difficulty
   - Incorrect streak of 2+ → Decrease difficulty
   - Level progression based on consistent performance
4. **Personalized Experience**: Each user gets questions tailored to their current skill level

### Subject Coverage

- **Data Structures & Algorithms**: Arrays, sorting, searching, complexity analysis
- **Operating Systems**: Processes, scheduling, memory management, synchronization
- **Database Management**: SQL, normalization, transactions, indexing
- **Computer Networks**: Protocols, OSI model, routing, network security

## 📊 Database Schema

### User Model
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  preferredDifficulty: String,
  subjectProgress: {
    daa: { currentLevel, correctAnswers, totalAnswers, streak },
    os: { currentLevel, correctAnswers, totalAnswers, streak },
    dbms: { currentLevel, correctAnswers, totalAnswers, streak },
    networks: { currentLevel, correctAnswers, totalAnswers, streak }
  }
}
```

### Question Model
```javascript
{
  subject: String,
  difficulty: String,
  level: Number,
  question: String,
  options: [String],
  correctAnswer: Number,
  explanation: String,
  tags: [String]
}
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Questions
- `GET /api/questions/:subject` - Get adaptive question
- `POST /api/questions/submit` - Submit answer

### Progress
- `GET /api/progress` - Get user progress
- `PUT /api/progress/difficulty` - Update preferred difficulty

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Interactive Elements**: Smooth animations and hover effects
- **Progress Visualization**: Progress bars, charts, and statistics
- **Color-coded Feedback**: Visual indicators for correct/incorrect answers
- **Accessibility**: Proper contrast ratios and keyboard navigation

## 🚀 Deployment

### Production Build
```bash
# Build the client
cd client
npm run build

# The built files will be in client/build/
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your-mongodb-atlas-connection-string
JWT_SECRET=your-production-secret-key
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Inspiration from modern e-learning platforms

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Happy Learning with Elera! 🎓**