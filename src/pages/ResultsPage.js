import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/ResultsPage.css';

function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (location.state && location.state.results) {
      setResults(location.state.results);
    } else {
      navigate('/');
    }
  }, [location, navigate]);

  if (!results) {
    return (
      <div className="results-page">
        <div className="container">
          <p>Loading results...</p>
        </div>
      </div>
    );
  }

  const { correct, total, percentage, passed, passThreshold, questionResults, timeTaken } = results;

  return (
    <div className="results-page">
      {/* Header */}
      <div className="results-header">
        <div className="container">
          <h1>Exam Results</h1>
        </div>
      </div>

      <div className="container results-content">
        {/* Score Card */}
        <div className={`score-card ${passed ? 'passed' : 'failed'}`}>
          <div className="score-status">
            {passed ? (
              <>
                <div className="status-icon">✓</div>
                <h2>PASSED</h2>
              </>
            ) : (
              <>
                <div className="status-icon">✗</div>
                <h2>NOT PASSED</h2>
              </>
            )}
          </div>

          <div className="score-details">
            <div className="score-number">
              <span className="percentage">{percentage}%</span>
              <span className="score-ratio">{correct}/{total} correct</span>
            </div>

            <div className="score-info">
              <p>
                <strong>Pass Threshold:</strong> {passThreshold}%
              </p>
              {timeTaken && (
                <p>
                  <strong>Time Taken:</strong> {Math.floor(timeTaken / 60)} min {timeTaken % 60} sec
                </p>
              )}
            </div>
          </div>

          <div className="score-bar">
            <div className="score-progress" style={{ width: `${percentage}%` }}></div>
          </div>
        </div>

        {/* Summary */}
        <div className="results-summary">
          <div className="summary-card">
            <h3>📊 Performance Summary</h3>
            <ul>
              <li><span>Correct Answers:</span> <strong>{correct}</strong></li>
              <li><span>Incorrect Answers:</span> <strong>{total - correct}</strong></li>
              <li><span>Total Questions:</span> <strong>{total}</strong></li>
              <li><span>Success Rate:</span> <strong>{percentage}%</strong></li>
            </ul>
          </div>

          <div className="summary-card">
            <h3>📋 Exam Details</h3>
            <ul>
              <li><span>Exam Type:</span> <strong>Real Exam (60 Questions)</strong></li>
              <li><span>Time Limit:</span> <strong>90 minutes</strong></li>
              <li>
                <span>Status:</span>
                <strong className={passed ? 'status-passed' : 'status-failed'}>
                  {passed ? 'CERTIFIED' : 'NOT CERTIFIED'}
                </strong>
              </li>
              <li><span>Pass/Fail Threshold:</span> <strong>{passThreshold}%</strong></li>
            </ul>
          </div>
        </div>

        {/* Question Details (Collapsible) */}
        <div className="details-section">
          <button
            className="btn btn-secondary toggle-details"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? '▼' : '▶'} Question-by-Question Details
          </button>

          {showDetails && (
            <div className="question-review">
              {questionResults && questionResults.map((q, idx) => (
                <div key={idx} className={`review-item ${q.isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="review-header">
                    <span className="question-number">Q{q.id}</span>
                    <span className="review-status">
                      {q.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                    </span>
                  </div>
                  <p className="question-text">{q.question.substring(0, 100)}...</p>
                  <div className="review-details">
                    <p><strong>Your Answer:</strong> {q.userAnswer || 'Not answered'}</p>
                    <p><strong>Correct Answer:</strong> {q.correctAnswer}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="results-actions">
          <button className="btn btn-primary" onClick={() => navigate('/exam/real')}>
            🔄 Retake Real Exam (60 Questions)
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/exam/learning')}>
            📚 Try Learning Exam (381 Questions)
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/')}>
            🏠 Return to Home
          </button>
        </div>

        {/* Recommendation */}
        {!passed && (
          <div className="alert alert-info">
            <h4>💡 Recommendation</h4>
            <p>You didn't pass this attempt. Review the question-by-question details above to identify weak areas.
              Try the Learning Exam to study those topics before retaking the Real Exam.</p>
          </div>
        )}

        {passed && (
          <div className="alert alert-success">
            <h4>🎉 Congratulations!</h4>
            <p>You passed the exam! You have successfully demonstrated knowledge of UIPath Automation Developer concepts.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResultsPage;
