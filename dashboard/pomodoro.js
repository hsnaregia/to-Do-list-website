const timerDisplay = document.querySelector('.time-left');
const startButton = document.querySelector('.start-btn');
const resetButton = document.querySelector('.reset-btn');

const SESSION_LENGTH = 25 * 60;
let timeLeft = SESSION_LENGTH;
let timerInterval = null;
let endAt = null;

function displayTimeLeft(seconds) {
  if (!timerDisplay) return;
  const safeSeconds = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;
  timerDisplay.textContent = `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

function stopTimer() {
  if (timerInterval !== null) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
  endAt = null;
  if (startButton) {
    startButton.disabled = false;
    startButton.textContent = 'Start';
  }
}

function tick() {
  if (endAt === null) return;

  timeLeft = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
  displayTimeLeft(timeLeft);

  if (timeLeft === 0) {
    stopTimer();
    window.alert('Pomodoro session finished!');
  }
}

function startTimer() {
  if (timerInterval !== null || timeLeft <= 0) return;

  endAt = Date.now() + timeLeft * 1000;
  if (startButton) {
    startButton.disabled = true;
    startButton.textContent = 'Running';
  }

  tick();
  timerInterval = window.setInterval(tick, 250);
}

function resetTimer() {
  stopTimer();
  timeLeft = SESSION_LENGTH;
  displayTimeLeft(timeLeft);
}

startButton?.addEventListener('click', startTimer);
resetButton?.addEventListener('click', resetTimer);
displayTimeLeft(timeLeft);
