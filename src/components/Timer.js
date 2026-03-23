import React from 'react';
import '../styles/Timer.css';

function Timer({ timeRemaining }) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const formatTime = (min, sec) => {
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  // Determine color based on time remaining
  let timerClass = 'timer';
  if (timeRemaining <= 300) { // 5 minutes
    timerClass += ' timer-critical';
  } else if (timeRemaining <= 600) { // 10 minutes
    timerClass += ' timer-warning';
  }

  return (
    <div className={timerClass}>
      <div className="timer-icon">⏱️</div>
      <div className="timer-content">
        <span className="timer-label">Time Remaining</span>
        <span className="timer-value">{formatTime(minutes, seconds)}</span>
      </div>
      {timeRemaining <= 300 && (
        <div className="timer-alert">
          ⚠️ Time running low!
        </div>
      )}
    </div>
  );
}

export default Timer;
