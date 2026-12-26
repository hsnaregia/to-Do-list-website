const timerDisplay = document.querySelector('.time-left');
const startButton = document.querySelector('.start-btn');
const resetButton = document.querySelector('.reset-btn');

const SESSION_LENGTH = 25 * 60;
let timeLeft = SESSION_LENGTH;
let timerInterval = null;

function displayTimeLeft(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  timerDisplay.textContent = `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  startButton.disabled = false;
  startButton.textContent = 'Start';
}

function startTimer() {
  if (timerInterval !== null || timeLeft <= 0) return;

  startButton.disabled = true;
  startButton.textContent = 'Running';
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    displayTimeLeft(timeLeft);

    if (timeLeft <= 0) {
      stopTimer();
      alert('Pomodoro session finished!');
    }
  }, 1000);
}

function resetTimer() {
  stopTimer();
  timeLeft = SESSION_LENGTH;
  displayTimeLeft(timeLeft);
}

startButton.addEventListener('click', startTimer);
resetButton.addEventListener('click', resetTimer);
displayTimeLeft(timeLeft);
