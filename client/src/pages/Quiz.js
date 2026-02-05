import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Home } from 'lucide-react';

const Quiz = () => {
  const { subject } = useParams();
  const navigate = useNavigate();
  
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const subjectNames = {
    daa: 'Data Structures & Algorithms',
    os: 'Operating Systems',
    dbms: 'Database Management Systems',
    networks: 'Computer Networks',
    cloud: 'Cloud Computing',
    iot: 'Internet of Things',
    ai: 'Principles of AI',
    fullstack: 'Full Stack Development',
    cpp: 'C++ Programming'
  };

  useEffect(() => {
    fetchQuestion();
  }, [subject]);

  const fetchQuestion = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/questions/${subject}`);
      setQuestion(response.data);
      setSelectedAnswer(null);
      setShowResult(false);
      setResult(null);
    } catch (error) {
      console.error('Error fetching question:', error);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (selectedAnswer === null) return;
    
    try {
      setSubmitting(true);
      const response = await axios.post('/api/questions/submit', {
        questionId: question.id,
        selectedAnswer,
        subject
      });
      
      setResult(response.data);
      setShowResult(true);
    } catch (error) {
      console.error('Error submitting answer:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const nextQuestion = () => {
    fetchQuestion();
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
          <p style={{ color: '#6b7280' }}>Loading question...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '90vh', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        {/* Header */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '4px'
            }}>
              {subjectNames[subject]}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className={`difficulty-badge difficulty-${question?.difficulty}`}>
                {question?.difficulty}
              </span>
              <span style={{ color: '#6b7280', fontSize: '14px' }}>
                Level {question?.level}
              </span>
            </div>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="btn btn-secondary"
          >
            <Home size={16} />
            Dashboard
          </button>
        </div>

        {/* Question Card */}
        <div className="card" style={{ marginBottom: '24px' }}>
          <h2 style={{
            fontSize: '20px',
            fontWeight: '500',
            color: '#1f2937',
            marginBottom: '24px',
            lineHeight: '1.6'
          }}>
            {question?.question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {question?.options.map((option, index) => (
              <button
                key={index}
                onClick={() => !showResult && setSelectedAnswer(index)}
                disabled={showResult}
                style={{
                  padding: '16px 20px',
                  border: '2px solid',
                  borderColor: showResult 
                    ? (index === result?.correctAnswer ? '#10b981' : index === selectedAnswer && !result?.correct ? '#ef4444' : '#e5e7eb')
                    : (selectedAnswer === index ? '#667eea' : '#e5e7eb'),
                  borderRadius: '12px',
                  background: showResult
                    ? (index === result?.correctAnswer ? '#ecfdf5' : index === selectedAnswer && !result?.correct ? '#fef2f2' : 'white')
                    : (selectedAnswer === index ? '#f0f4ff' : 'white'),
                  color: showResult
                    ? (index === result?.correctAnswer ? '#065f46' : index === selectedAnswer && !result?.correct ? '#991b1b' : '#374151')
                    : (selectedAnswer === index ? '#667eea' : '#374151'),
                  cursor: showResult ? 'default' : 'pointer',
                  textAlign: 'left',
                  fontSize: '16px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <span style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: showResult
                    ? (index === result?.correctAnswer ? '#10b981' : index === selectedAnswer && !result?.correct ? '#ef4444' : '#e5e7eb')
                    : (selectedAnswer === index ? '#667eea' : '#e5e7eb'),
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '600',
                  flexShrink: 0
                }}>
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
                {showResult && index === result?.correctAnswer && (
                  <CheckCircle size={20} color="#10b981" style={{ marginLeft: 'auto' }} />
                )}
                {showResult && index === selectedAnswer && !result?.correct && (
                  <XCircle size={20} color="#ef4444" style={{ marginLeft: 'auto' }} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Result Section */}
        {showResult && (
          <div className="card" style={{
            background: result?.correct ? '#ecfdf5' : '#fef2f2',
            border: `2px solid ${result?.correct ? '#10b981' : '#ef4444'}`,
            marginBottom: '24px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '16px'
            }}>
              {result?.correct ? (
                <CheckCircle size={24} color="#10b981" />
              ) : (
                <XCircle size={24} color="#ef4444" />
              )}
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: result?.correct ? '#065f46' : '#991b1b'
              }}>
                {result?.correct ? 'Correct!' : 'Incorrect'}
              </h3>
            </div>
            
            <p style={{
              color: result?.correct ? '#065f46' : '#991b1b',
              lineHeight: '1.6',
              marginBottom: '16px'
            }}>
              {result?.explanation}
            </p>

            <div style={{
              display: 'flex',
              gap: '8px',
              fontSize: '14px',
              color: '#6b7280'
            }}>
              <span>New Level: {result?.newLevel}</span>
              <span>•</span>
              <span>Streak: {result?.streak >= 0 ? '+' : ''}{result?.streak}</span>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center'
        }}>
          {!showResult ? (
            <button
              onClick={submitAnswer}
              disabled={selectedAnswer === null || submitting}
              className="btn btn-primary"
              style={{
                padding: '14px 28px',
                fontSize: '16px',
                opacity: selectedAnswer === null ? 0.5 : 1
              }}
            >
              {submitting ? 'Submitting...' : 'Submit Answer'}
            </button>
          ) : (
            <>
              <button
                onClick={nextQuestion}
                className="btn btn-primary"
                style={{
                  padding: '14px 28px',
                  fontSize: '16px'
                }}
              >
                <ArrowRight size={16} />
                Next Question
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="btn btn-secondary"
                style={{
                  padding: '14px 28px',
                  fontSize: '16px'
                }}
              >
                <Home size={16} />
                Back to Dashboard
              </button>
            </>
          )}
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

export default Quiz;