import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/HomePage.css';

function HomePage() {
  return (
    <div className="home-page">
      {/* Header */}
      <div className="header">
        <div className="container">
          <h1>UiPath Certification Exam</h1>
          <p>Automation Developer Associate - Practice Platform</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container main-content">
        <div className="intro-section">
          <h2>Welcome to UiPath Certification Platform</h2>
          <p>
            Prepare for your UiPath Certified Professional - Automation Developer Associate exam.
            Choose between learning with immediate feedback or taking a practice exam.
          </p>
        </div>

        <div className="exam-selection">
          {/* Learning Exam Card */}
          <Link to="/exam/learning" className="exam-card learning-card">
            <div className="exam-icon">📚</div>
            <h3>Learning Exam</h3>
            <div className="exam-details">
              <p className="detail-item">
                <strong>Questions</strong> 381 MCQs
              </p>
              <p className="detail-item">
                <strong>Time</strong> Unlimited
              </p>
              <p className="detail-item">
                <strong>Feedback</strong> Instant
              </p>
              <p className="detail-item">
                <strong>Scoring</strong> None
              </p>
            </div>
            <p className="exam-description">
              Perfect for studying and understanding concepts. Each question is followed by the correct
              answer. Questions and answers are randomly shuffled on each attempt.
            </p>
            <div className="btn btn-primary">Start Learning Exam →</div>
          </Link>

          {/* Real Exam Card */}
          <Link to="/exam/real" className="exam-card real-card">
            <div className="exam-icon">🎯</div>
            <h3>Real Exam</h3>
            <div className="exam-details">
              <p className="detail-item">
                <strong>Questions</strong> 60 MCQs
              </p>
              <p className="detail-item">
                <strong>Time</strong> 90 Minutes
              </p>
              <p className="detail-item">
                <strong>Feedback</strong> After Submit
              </p>
              <p className="detail-item">
                <strong>Pass Score</strong> 70%
              </p>
            </div>
            <p className="exam-description">
              Simulate the actual certification exam. You cannot see answers during the exam. After
              submission, get detailed feedback with your score and performance breakdown.
            </p>
            <div className="btn btn-primary">Start Real Exam →</div>
          </Link>
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-box">
            <h4>📊 How It Works</h4>
            <ul>
              <li>Select an exam type (Learning or Real)</li>
              <li>Answer multiple-choice questions</li>
              <li>Get instant feedback in Learning mode</li>
              <li>Get your final score in Real mode</li>
              <li>Retake anytime - questions shuffle each time</li>
            </ul>
          </div>

          <div className="info-box">
            <h4>✅ Key Features</h4>
            <ul>
              <li>381 authentic MCQ questions from certification</li>
              <li>Questions with visual elements and exhibits</li>
              <li>Randomized question and answer order</li>
              <li>Detailed performance analytics</li>
              <li>Mobile responsive design</li>
            </ul>
          </div>

          <div className="info-box">
            <h4>💡 Tips for Success</h4>
            <ul>
              <li>Start with Learning Exam to understand format</li>
              <li>Review explanations for correct answers</li>
              <li>Take multiple Real Exams to track progress</li>
              <li>Focus on weak areas based on results</li>
              <li>Aim for 70% or higher to pass</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2024 UiPath Certification Platform | Practice Questions | Not an Official UiPath Product</p>
      </footer>
    </div>
  );
}

export default HomePage;
