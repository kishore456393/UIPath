import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/CompletionPage.css';

function CompletionPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const totalQuestions = location.state?.totalQuestions || 381;

  return (
    <div className="completion-page">
      <div className="completion-container">
        <div className="completion-icon">🎓</div>
        <h1>Learning Exam Complete!</h1>
        <p className="completion-message">
          You have successfully completed the learning exam with all {totalQuestions} questions.
        </p>

        <div className="completion-tips">
          <h3>What's Next?</h3>
          <ul>
            <li>Review the topics you found challenging</li>
            <li>Take the Real Exam to test your knowledge</li>
            <li>Retry the learning exam to reinforce concepts</li>
            <li>Aim for 70% or higher on the real exam to pass</li>
          </ul>
        </div>

        <div className="completion-actions">
          <button className="btn btn-primary" onClick={() => navigate('/exam/real')}>
            Take Real Exam (60 Questions, 90 Minutes)
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/exam/learning')}>
            Retake Learning Exam
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompletionPage;
