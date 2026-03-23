import React, { useState, useEffect } from 'react';
import '../styles/QuestionCard.css';

function QuestionCard({ question, isAnswered, selectedAnswer, onAnswerChange, isLearningMode, questionNumber }) {
  const [revealAnswer, setRevealAnswer] = useState(false);

  // Reset reveal state when question changes
  useEffect(() => {
    setRevealAnswer(false);
  }, [questionNumber]);

  const handleRevealAnswer = () => {
    setRevealAnswer(true);
  };

  return (
    <div className="question-card">
      {/* Question Text */}
      <div className="question-text">
        <h3>Question {questionNumber}</h3>
        <p>{question.question}</p>

        {question.hasImage && (
          <div className="image-indicator">
            <strong>Note:</strong> {question.imageNote || 'This question references an exhibit/image from the PDF.'}
          </div>
        )}
      </div>

      {/* Options */}
      <div className="options-list">
        {question.options.map((option, idx) => {
          const optionLetter = option.charAt(0); // A, B, C, or D
          const isSelected = selectedAnswer === optionLetter;
          const isCorrect = optionLetter === question.correctAnswer;

          let optionClass = 'option';
          if (isSelected) optionClass += ' selected';
          if (revealAnswer && isCorrect) optionClass += ' correct';
          if (revealAnswer && isSelected && !isCorrect) optionClass += ' incorrect';

          return (
            <label key={idx} className={optionClass}>
              <input
                type="radio"
                name={`question-${questionNumber}`}
                value={optionLetter}
                checked={isSelected}
                onChange={() => onAnswerChange(optionLetter)}
                disabled={revealAnswer}
              />
              <span className="option-text">{option}</span>
              {revealAnswer && isCorrect && <span className="correct-icon">✓</span>}
              {revealAnswer && isSelected && !isCorrect && <span className="incorrect-icon">✗</span>}
            </label>
          );
        })}
      </div>

      {/* Learning Mode - Reveal Answer */}
      {isLearningMode && (
        <div className="learning-actions">
          {!revealAnswer ? (
            <button
              className="btn btn-secondary"
              onClick={handleRevealAnswer}
              disabled={!isAnswered}
            >
              Reveal Answer
            </button>
          ) : (
            <div className="answer-revealed">
              <p className="correct-answer">
                ✓ Correct answer: <strong>{question.correctAnswer})</strong>
              </p>
              {question.explanation && (
                <div className="explanation">
                  <h4>Explanation:</h4>
                  <p>{question.explanation}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Real Mode - Show submission warning */}
      {!isLearningMode && !isAnswered && (
        <div className="alert alert-info">
          Please select an answer to continue
        </div>
      )}
    </div>
  );
}

export default QuestionCard;
