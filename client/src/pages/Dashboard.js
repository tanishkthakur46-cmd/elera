import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { Brain, Database, Cpu, Network, Play, Settings, TrendingUp, Cloud, Smartphone, Bot, Code, FileCode } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState(user?.preferredDifficulty || 'easy');

  const subjects = [
    { 
      id: 'daa', 
      name: 'Data Structures & Algorithms', 
      icon: <Brain size={40} />,
      color: '#667eea'
    },
    { 
      id: 'os', 
      name: 'Operating Systems', 
      icon: <Cpu size={40} />,
      color: '#f59e0b'
    },
    { 
      id: 'dbms', 
      name: 'Database Management', 
      icon: <Database size={40} />,
      color: '#10b981'
    },
    { 
      id: 'networks', 
      name: 'Computer Networks', 
      icon: <Network size={40} />,
      color: '#ef4444'
    },
    { 
      id: 'cloud', 
      name: 'Cloud Computing', 
      icon: <Cloud size={40} />,
      color: '#8b5cf6'
    },
    { 
      id: 'iot', 
      name: 'Internet of Things', 
      icon: <Smartphone size={40} />,
      color: '#06b6d4'
    },
    { 
      id: 'ai', 
      name: 'Principles of AI', 
      icon: <Bot size={40} />,
      color: '#f97316'
    },
    { 
      id: 'fullstack', 
      name: 'Full Stack Development', 
      icon: <Code size={40} />,
      color: '#84cc16'
    },
    { 
      id: 'cpp', 
      name: 'C++ Programming', 
      icon: <FileCode size={40} />,
      color: '#6366f1'
    }
  ];

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const response = await axios.get('/api/progress');
      setProgress(response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const updateDifficulty = async (difficulty) => {
    try {
      await axios.put('/api/progress/difficulty', { difficulty });
      setSelectedDifficulty(difficulty);
    } catch (error) {
      console.error('Error updating difficulty:', error);
    }
  };

  const getAccuracy = (subject) => {
    if (!progress?.subjectProgress[subject]) return 0;
    const { correctAnswers, totalAnswers } = progress.subjectProgress[subject];
    return totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  };

  return (
    <div style={{ minHeight: '90vh', padding: '40px 0' }}>
      <div className="container">
        {/* Welcome Section */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '32px',
          backdropFilter: 'blur(10px)'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '600',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            Welcome back, {user?.username}! 👋
          </h1>
          <p style={{ color: '#6b7280', fontSize: '18px' }}>
            Ready to continue your learning journey? Pick a subject to start practicing.
          </p>
        </div>

        {/* Settings Section */}
        <div className="card" style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '20px'
          }}>
            <Settings size={24} color="#667eea" />
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937' }}>
              Learning Preferences
            </h2>
          </div>
          
          <div>
            <label style={{
              display: 'block',
              marginBottom: '12px',
              fontWeight: '500',
              color: '#374151'
            }}>
              Preferred Difficulty Level
            </label>
            <div style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap'
            }}>
              {['easy', 'medium', 'hard', 'expert'].map((difficulty) => (
                <button
                  key={difficulty}
                  onClick={() => updateDifficulty(difficulty)}
                  style={{
                    padding: '8px 16px',
                    border: selectedDifficulty === difficulty ? '2px solid #667eea' : '2px solid #e5e7eb',
                    borderRadius: '8px',
                    background: selectedDifficulty === difficulty ? '#667eea' : 'white',
                    color: selectedDifficulty === difficulty ? 'white' : '#374151',
                    cursor: 'pointer',
                    fontWeight: '500',
                    textTransform: 'capitalize',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {difficulty}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Subjects Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {subjects.map((subject) => {
            const subjectProgress = progress?.subjectProgress[subject.id];
            const accuracy = getAccuracy(subject.id);
            const currentLevel = subjectProgress?.currentLevel || 1;
            const streak = subjectProgress?.streak || 0;

            return (
              <div key={subject.id} className="card" style={{
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: `linear-gradient(90deg, ${subject.color}, ${subject.color}aa)`,
                  opacity: 0.8
                }} />
                
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{ color: subject.color }}>
                    {subject.icon}
                  </div>
                  <div>
                    <h3 style={{
                      fontSize: '18px',
                      fontWeight: '600',
                      color: '#1f2937',
                      marginBottom: '4px'
                    }}>
                      {subject.name}
                    </h3>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}>
                      <span className={`difficulty-badge difficulty-${selectedDifficulty}`}>
                        {selectedDifficulty}
                      </span>
                      <span style={{ color: '#6b7280', fontSize: '14px' }}>
                        Level {currentLevel}
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '16px',
                  marginBottom: '20px'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '600',
                      color: subject.color
                    }}>
                      {accuracy}%
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Accuracy
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      fontSize: '24px',
                      fontWeight: '600',
                      color: streak >= 0 ? '#10b981' : '#ef4444'
                    }}>
                      {streak >= 0 ? '+' : ''}{streak}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Streak
                    </div>
                  </div>
                </div>

                <Link
                  to={`/quiz/${subject.id}`}
                  className="btn btn-primary"
                  style={{
                    width: '100%',
                    background: subject.color,
                    border: 'none'
                  }}
                >
                  <Play size={16} />
                  Start Quiz
                </Link>
              </div>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="card">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '20px'
          }}>
            <TrendingUp size={24} color="#667eea" />
            <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#1f2937' }}>
              Overall Progress
            </h2>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '20px'
          }}>
            {subjects.map((subject) => {
              const subjectProgress = progress?.subjectProgress[subject.id];
              const totalQuestions = subjectProgress?.totalAnswers || 0;
              
              return (
                <div key={subject.id} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: subject.color,
                    marginBottom: '4px'
                  }}>
                    {totalQuestions}
                  </div>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    {subject.name.split(' ')[0]} Questions
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;