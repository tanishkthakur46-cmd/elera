import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { TrendingUp, Target, Award, Brain, Database, Cpu, Network, Cloud, Smartphone, Bot, Code, FileCode } from 'lucide-react';

const Progress = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  const subjects = [
    { 
      id: 'daa', 
      name: 'Data Structures & Algorithms', 
      icon: <Brain size={32} />,
      color: '#667eea'
    },
    { 
      id: 'os', 
      name: 'Operating Systems', 
      icon: <Cpu size={32} />,
      color: '#f59e0b'
    },
    { 
      id: 'dbms', 
      name: 'Database Management', 
      icon: <Database size={32} />,
      color: '#10b981'
    },
    { 
      id: 'networks', 
      name: 'Computer Networks', 
      icon: <Network size={32} />,
      color: '#ef4444'
    },
    { 
      id: 'cloud', 
      name: 'Cloud Computing', 
      icon: <Cloud size={32} />,
      color: '#8b5cf6'
    },
    { 
      id: 'iot', 
      name: 'Internet of Things', 
      icon: <Smartphone size={32} />,
      color: '#06b6d4'
    },
    { 
      id: 'ai', 
      name: 'Principles of AI', 
      icon: <Bot size={32} />,
      color: '#f97316'
    },
    { 
      id: 'fullstack', 
      name: 'Full Stack Development', 
      icon: <Code size={32} />,
      color: '#84cc16'
    },
    { 
      id: 'cpp', 
      name: 'C++ Programming', 
      icon: <FileCode size={32} />,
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
    } finally {
      setLoading(false);
    }
  };

  const getAccuracy = (subject) => {
    if (!progress?.subjectProgress[subject]) return 0;
    const { correctAnswers, totalAnswers } = progress.subjectProgress[subject];
    return totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
  };

  const getTotalQuestions = () => {
    if (!progress?.subjectProgress) return 0;
    return Object.values(progress.subjectProgress).reduce((total, subject) => {
      return total + (subject.totalAnswers || 0);
    }, 0);
  };

  const getTotalCorrect = () => {
    if (!progress?.subjectProgress) return 0;
    return Object.values(progress.subjectProgress).reduce((total, subject) => {
      return total + (subject.correctAnswers || 0);
    }, 0);
  };

  const getOverallAccuracy = () => {
    const total = getTotalQuestions();
    const correct = getTotalCorrect();
    return total > 0 ? Math.round((correct / total) * 100) : 0;
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e5e7eb',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }} />
          <p style={{ color: '#6b7280' }}>Loading progress...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '90vh', padding: '40px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '32px',
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '600',
            color: '#1f2937',
            marginBottom: '8px'
          }}>
            Your Learning Progress
          </h1>
          <p style={{ color: '#6b7280', fontSize: '18px' }}>
            Track your performance across all computer science subjects
          </p>
        </div>

        {/* Overall Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '32px'
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '12px'
            }}>
              <TrendingUp size={32} color="#667eea" />
            </div>
            <div style={{
              fontSize: '28px',
              fontWeight: '600',
              color: '#667eea',
              marginBottom: '4px'
            }}>
              {getOverallAccuracy()}%
            </div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Overall Accuracy
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '12px'
            }}>
              <Target size={32} color="#10b981" />
            </div>
            <div style={{
              fontSize: '28px',
              fontWeight: '600',
              color: '#10b981',
              marginBottom: '4px'
            }}>
              {getTotalQuestions()}
            </div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Total Questions
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '12px'
            }}>
              <Award size={32} color="#f59e0b" />
            </div>
            <div style={{
              fontSize: '28px',
              fontWeight: '600',
              color: '#f59e0b',
              marginBottom: '4px'
            }}>
              {getTotalCorrect()}
            </div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Correct Answers
            </div>
          </div>
        </div>

        {/* Subject Progress */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '24px'
        }}>
          {subjects.map((subject) => {
            const subjectProgress = progress?.subjectProgress[subject.id];
            const accuracy = getAccuracy(subject.id);
            const currentLevel = subjectProgress?.currentLevel || 1;
            const streak = subjectProgress?.streak || 0;
            const totalAnswers = subjectProgress?.totalAnswers || 0;
            const correctAnswers = subjectProgress?.correctAnswers || 0;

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
                  background: `linear-gradient(90deg, ${subject.color}, ${subject.color}aa)`
                }} />

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '24px'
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
                      fontSize: '14px',
                      color: '#6b7280'
                    }}>
                      Level {currentLevel} • {totalAnswers} questions attempted
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>
                      Accuracy
                    </span>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: subject.color
                    }}>
                      {accuracy}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{
                        width: `${accuracy}%`,
                        background: subject.color
                      }}
                    />
                  </div>
                </div>

                {/* Stats Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: '16px',
                  textAlign: 'center'
                }}>
                  <div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '600',
                      color: '#10b981'
                    }}>
                      {correctAnswers}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Correct
                    </div>
                  </div>
                  
                  <div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '600',
                      color: '#ef4444'
                    }}>
                      {totalAnswers - correctAnswers}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Incorrect
                    </div>
                  </div>
                  
                  <div>
                    <div style={{
                      fontSize: '20px',
                      fontWeight: '600',
                      color: streak >= 0 ? '#10b981' : '#ef4444'
                    }}>
                      {streak >= 0 ? '+' : ''}{streak}
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      Streak
                    </div>
                  </div>
                </div>

                {/* Level Progress */}
                <div style={{
                  marginTop: '20px',
                  padding: '16px',
                  background: '#f9fafb',
                  borderRadius: '8px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '8px'
                  }}>
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>
                      Current Level
                    </span>
                    <span style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: subject.color
                    }}>
                      {currentLevel}/10
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{
                        width: `${(currentLevel / 10) * 100}%`,
                        background: subject.color
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Progress;