import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import QuestionCard from '../components/QuestionCard';
import Timer from '../components/Timer';
import { getLearningExamQuestions, getRealExamQuestions, calculateResults } from '../utils/examUtils';
import '../styles/ExamPage.css';

function ExamPage() {
  const { type } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [startTime] = useState(Date.now());

  const examType = type === 'learning' ? 'learning' : 'real';
  const isLearningMode = examType === 'learning';
  const isRealMode = examType === 'real';

  // Refs for timer callback
  const questionsRef = useRef(questions);
  const userAnswersRef = useRef(userAnswers);

  useEffect(() => {
    questionsRef.current = questions;
  }, [questions]);

  useEffect(() => {
    userAnswersRef.current = userAnswers;
  }, [userAnswers]);

  // Auto submit when time runs out
  const handleAutoSubmit = useCallback(() => {
    if (!isRealMode) return;
    const results = calculateResults(userAnswersRef.current, questionsRef.current);
    const timeTaken = Math.round((Date.now() - startTime) / 1000);
    navigate('/results/exam', {
      state: {
        results: {
          ...results,
          timeTaken,
          mode: 'real'
        }
      }
    });
  }, [isRealMode, navigate, startTime]);

  // Load exam on mount
  useEffect(() => {
    setLoading(true);

    // Small delay to show loading state
    setTimeout(() => {
      const qs = isLearningMode ? getLearningExamQuestions() : getRealExamQuestions();
      setQuestions(qs);
      setUserAnswers(new Array(qs.length).fill(null));

      if (isRealMode) {
        setTimeRemaining(5400); // 90 minutes
      }

      setLoading(false);
    }, 500);
  }, [isLearningMode, isRealMode]);

  // Timer effect for real exam
  useEffect(() => {
    if (!isRealMode || timeRemaining === null) return;

    if (timeRemaining <= 0) {
      handleAutoSubmit();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, isRealMode, handleAutoSubmit]);

  const handleAnswerChange = (answer) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentIndex] = answer;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (isRealMode) {
      const results = calculateResults(userAnswers, questions);
      const timeTaken = Math.round((Date.now() - startTime) / 1000);
      navigate('/results/exam', {
        state: {
          results: {
            ...results,
            timeTaken,
            mode: 'real'
          }
        }
      });
    } else {
      navigate('/completion', { state: { totalQuestions: questions.length } });
    }
  };

  if (loading) {
    return (
      <div className="exam-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading exam...</p>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;

  return (
    <div className="exam-page">
      {/* Header */}
      <div className="exam-header">
        <div className="container flex-between">
          <div>
            <h2>{isLearningMode ? 'Learning Exam' : 'Real Exam'}</h2>
            <p>Question {currentIndex + 1} of {totalQuestions}</p>
          </div>
          {isRealMode && timeRemaining !== null && (
            <Timer timeRemaining={timeRemaining} />
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container exam-content">
        {/* Progress Bar */}
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            ></div>
          </div>
          <p className="progress-text">{currentIndex + 1} of {totalQuestions}</p>
        </div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          isAnswered={userAnswers[currentIndex] !== null}
          selectedAnswer={userAnswers[currentIndex]}
          onAnswerChange={handleAnswerChange}
          isLearningMode={isLearningMode}
          questionNumber={currentIndex + 1}
        />

        {/* Navigation Buttons */}
        <div className="navigation-buttons">
          <button
            className="btn btn-secondary"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            title="Go to previous question"
          >
            ← Previous
          </button>

          <div className="button-spacer"></div>

          {currentIndex < totalQuestions - 1 ? (
            <button className="btn btn-primary" onClick={handleNext}>
              Next →
            </button>
          ) : (
            <button className="btn btn-primary submit-btn" onClick={handleSubmit}>
              {isLearningMode ? 'Complete Exam' : 'Submit Exam'}
            </button>
          )}
        </div>

        {/* Warning for unanswered questions in real exam */}
        {isRealMode && userAnswers.filter(a => a === null).length > 0 && (
          <div className="alert alert-info">
            ⚠️ You have {userAnswers.filter(a => a === null).length} unanswered questions.
            Unanswered questions will be marked as incorrect.
          </div>
        )}
      </div>
    </div>
  );
}

export default ExamPage;
