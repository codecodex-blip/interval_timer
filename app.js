// Select elements
const timeDisplay = document.getElementById('time');
const phaseDisplay = document.getElementById('phase');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const startBtn = document.getElementById('start');

let currentTime = 30; // 30 seconds
let phase = 'Workout'; // Can be 'Workout', 'Rest', 'Long Rest'
let timer;        // to store the interval
let isRunning = false; // to prevent multiple timers
// Function to update the display
function updateDisplay() {
    let minutes = Math.floor(currentTime / 60);
    let seconds = currentTime % 60;
    timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    phaseDisplay.textContent = phase;
}

updateDisplay();

function startTimer() {
    if (isRunning) return; // prevent multiple intervals
    isRunning = true;

    timer = setInterval(() => {
        currentTime--;
        updateDisplay();

        // When time hits 0 → we’ll switch phase later
        if (currentTime <= 0) {
            clearInterval(timer);
            isRunning = false;
        }
    }, 1000);
}

// Pause function
function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}
// Reset function
function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    currentTime = 30;
    phase = 'Workout';
    updateDisplay();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer); D