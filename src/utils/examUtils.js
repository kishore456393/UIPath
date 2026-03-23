/**
 * Exam Utilities for Static Frontend
 * Handles question shuffling, scoring, and session management
 */

import questionsData from '../data/questions.json';

/**
 * Fisher-Yates shuffle algorithm
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Shuffle options for a question and update correct answer
 */
function shuffleOptionsForQuestion(question) {
  const letters = ['A', 'B', 'C', 'D'];
  const originalOptions = question.options;
  const originalCorrectAnswer = question.correctAnswer;

  const correctIndex = letters.indexOf(originalCorrectAnswer);
  if (correctIndex === -1) return question;

  const correctOptionText = originalOptions[correctIndex];

  const optionObjects = originalOptions.map((opt, idx) => ({
    text: opt,
    originalLetter: letters[idx]
  }));

  const shuffledOptions = shuffleArray(optionObjects);

  let newCorrectAnswer = originalCorrectAnswer;
  for (let i = 0; i < shuffledOptions.length; i++) {
    if (shuffledOptions[i].text === correctOptionText) {
      newCorrectAnswer = letters[i];
      break;
    }
  }

  const newOptions = shuffledOptions.map((opt, idx) => {
    const text = opt.text.replace(/^[A-D][.)]\s*/, `${letters[idx]}) `);
    return text;
  });

  return {
    ...question,
    options: newOptions,
    correctAnswer: newCorrectAnswer
  };
}

/**
 * Prepare questions with shuffled options
 */
function prepareQuestionsWithShuffledOptions(questions) {
  return questions.map(q => {
    if (q.options && q.options.length === 4 && !q.isSpecialFormat) {
      return shuffleOptionsForQuestion(q);
    }
    return { ...q };
  });
}

/**
 * Get all questions for learning mode
 */
export function getLearningExamQuestions() {
  const shuffled = shuffleArray(questionsData);
  return prepareQuestionsWithShuffledOptions(shuffled);
}

/**
 * Get 60 random questions for real exam mode
 */
export function getRealExamQuestions() {
  const shuffled = shuffleArray(questionsData);
  const selected = shuffled.slice(0, 60);
  return prepareQuestionsWithShuffledOptions(selected);
}

/**
 * Calculate exam results
 */
export function calculateResults(userAnswers, questions) {
  let correct = 0;

  const questionResults = questions.map((q, idx) => {
    const userAnswer = userAnswers[idx];
    const isCorrect = userAnswer === q.correctAnswer;
    if (isCorrect) correct++;

    return {
      id: q.id,
      question: q.question,
      userAnswer: userAnswer || null,
      correctAnswer: q.correctAnswer,
      isCorrect,
      options: q.options,
      hasImage: q.hasImage
    };
  });

  const total = questions.length;
  const percentage = Math.round((correct / total) * 100);
  const passed = percentage >= 70;

  return {
    correct,
    total,
    percentage,
    passed,
    passThreshold: 70,
    questionResults
  };
}

/**
 * Get total question count
 */
export function getTotalQuestionCount() {
  return questionsData.length;
}
