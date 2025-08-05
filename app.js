// Select elements
const timeDisplay = document.getElementById('time');
const phaseDisplay = document.getElementById('phase');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const startBtn = document.getElementById('start');
const progressCircle = document.querySelector('.progress-ring__progress');

// Timer settings
let currentTime = 30; // 30 seconds
let maxTime = 30; // store max time for each phase (for progress circle)
let phase = 'Workout'; // Can be 'Workout', 'Rest', 'Long Rest'
let cycleCount = 0; // count 1–5 cycles
let timer;
let isRunning = false;

// Progress circle calculations
const radius = 90;
const circumference = 2 * Math.PI * radius;
progressCircle.style.strokeDasharray = circumference;
progressCircle.style.strokeDashoffset = 0;

// Function to update the progress circle
function updateCircle() {
    const progress = currentTime / maxTime;
    const offset = circumference - progress * circumference;
    progressCircle.style.strokeDashoffset = offset;
}

// Function to update the display
function updateDisplay() {
    let minutes = Math.floor(currentTime / 60);
    let seconds = currentTime % 60;
    timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    phaseDisplay.textContent = phase;
    // Change circle color based on phase
    if (phase === 'Workout') {
        progressCircle.style.stroke = '#22c55e'; // green
    } else if (phase === 'Rest') {
        progressCircle.style.stroke = '#ef4444'; // red
    } else if (phase === 'Long Rest') {
        progressCircle.style.stroke = '#3b82f6'; // blue
    }
    updateCircle();
}

// Switch between Workout → Rest → Long Rest
function switchPhase() {
    if (phase === 'Workout') {
        phase = 'Rest';
        currentTime = 30;
        maxTime = 30;
    } else if (phase === 'Rest') {
        cycleCount++;
        if (cycleCount >= 5) {
            phase = 'Long Rest';
            currentTime = 120; // 2 minutes
            maxTime = 120;
            cycleCount = 0; // reset cycle count after long rest
        } else {
            phase = 'Workout';
            currentTime = 30;
            maxTime = 30;
        }
    } else if (phase === 'Long Rest') {
        phase = 'Workout';
        currentTime = 30;
        maxTime = 30;
    }
    updateDisplay();
}

// Start function
function startTimer() {
    if (isRunning) return; // prevent multiple intervals
    isRunning = true;

    timer = setInterval(() => {
        currentTime--;
        updateDisplay();

        if (currentTime <= 0) {
            clearInterval(timer);
            isRunning = false;
            switchPhase();
            startTimer(); // automatically continue next phase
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
    maxTime = 30;
    phase = 'Workout';
    cycleCount = 0;
    updateDisplay();
}

// Event listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize
updateDisplay();
