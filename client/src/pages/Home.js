import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Brain, Target, TrendingUp, Users, Database, Cpu, Network, Cloud, Smartphone, Bot, Code, FileCode } from 'lucide-react';

const Home = () => {
  const { user } = useAuth();

  const subjects = [
    { 
      id: 'daa', 
      name: 'Data Structures & Algorithms', 
      icon: <Brain size={32} />,
      description: 'Master algorithmic thinking and data structures'
    },
    { 
      id: 'os', 
      name: 'Operating Systems', 
      icon: <Cpu size={32} />,
      description: 'Understand system processes and memory management'
    },
    { 
      id: 'dbms', 
      name: 'Database Management', 
      icon: <Database size={32} />,
      description: 'Learn database design and SQL optimization'
    },
    { 
      id: 'networks', 
      name: 'Computer Networks', 
      icon: <Network size={32} />,
      description: 'Explore networking protocols and architectures'
    },
    { 
      id: 'cloud', 
      name: 'Cloud Computing', 
      icon: <Cloud size={32} />,
      description: 'Master cloud services and distributed systems'
    },
    { 
      id: 'iot', 
      name: 'Internet of Things', 
      icon: <Smartphone size={32} />,
      description: 'Learn IoT devices and connectivity protocols'
    },
    { 
      id: 'ai', 
      name: 'Principles of AI', 
      icon: <Bot size={32} />,
      description: 'Understand machine learning and AI fundamentals'
    },
    { 
      id: 'fullstack', 
      name: 'Full Stack Development', 
      icon: <Code size={32} />,
      description: 'Build complete web applications from frontend to backend'
    },
    { 
      id: 'cpp', 
      name: 'C++ Programming', 
      icon: <FileCode size={32} />,
      description: 'Master object-oriented programming and system development'
    }
  ];

  const features = [
    {
      icon: <Target size={24} />,
      title: 'Adaptive Learning',
      description: 'Questions adjust to your skill level automatically'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Progress Tracking',
      description: 'Monitor your improvement across all subjects'
    },
    {
      icon: <Users size={24} />,
      title: 'Personalized Experience',
      description: 'Choose your preferred difficulty level'
    }
  ];

  return (
    <div style={{ minHeight: '90vh' }}>
      {/* Hero Section */}
      <section style={{
        padding: '80px 0',
        textAlign: 'center',
        color: 'white'
      }}>
        <div className="container">
          <h1 style={{
            fontSize: '48px',
            fontWeight: '700',
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Master Computer Science with
            <br />
            <span style={{ color: '#fbbf24' }}>Adaptive Learning</span>
          </h1>
          <p style={{
            fontSize: '20px',
            marginBottom: '40px',
            opacity: 0.9,
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}>
            Elera adapts to your learning pace, making computer science concepts 
            easier to understand through personalized MCQ challenges.
          </p>
          {!user ? (
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <Link to="/register" className="btn btn-primary" style={{
                padding: '16px 32px',
                fontSize: '18px'
              }}>
                Start Learning Free
              </Link>
              <Link to="/login" className="btn btn-secondary" style={{
                padding: '16px 32px',
                fontSize: '18px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: 'white',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}>
                Sign In
              </Link>
            </div>
          ) : (
            <Link to="/dashboard" className="btn btn-primary" style={{
              padding: '16px 32px',
              fontSize: '18px'
            }}>
              Continue Learning
            </Link>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '80px 0',
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div className="container">
          <h2 style={{
            textAlign: 'center',
            fontSize: '36px',
            fontWeight: '600',
            marginBottom: '60px',
            color: 'white'
          }}>
            Why Choose Elera?
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px'
          }}>
            {features.map((feature, index) => (
              <div key={index} className="card" style={{
                textAlign: 'center',
                background: 'rgba(255, 255, 255, 0.95)'
              }}>
                <div style={{
                  color: '#667eea',
                  marginBottom: '16px',
                  display: 'flex',
                  justifyContent: 'center'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#1f2937'
                }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <h2 style={{
            textAlign: 'center',
            fontSize: '36px',
            fontWeight: '600',
            marginBottom: '60px',
            color: 'white'
          }}>
            Computer Science Subjects
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {subjects.map((subject) => (
              <div key={subject.id} className="card" style={{
                background: 'rgba(255, 255, 255, 0.95)',
                textAlign: 'center'
              }}>
                <div style={{
                  color: '#667eea',
                  marginBottom: '16px',
                  display: 'flex',
                  justifyContent: 'center'
                }}>
                  {subject.icon}
                </div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: '#1f2937'
                }}>
                  {subject.name}
                </h3>
                <p style={{
                  color: '#6b7280',
                  marginBottom: '20px',
                  lineHeight: '1.5'
                }}>
                  {subject.description}
                </p>
                {user ? (
                  <Link 
                    to={`/quiz/${subject.id}`} 
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    Start Quiz
                  </Link>
                ) : (
                  <Link 
                    to="/register" 
                    className="btn btn-secondary"
                    style={{ width: '100%' }}
                  >
                    Sign Up to Start
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;