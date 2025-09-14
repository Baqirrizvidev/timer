document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const timerDisplay = document.getElementById('timer-display');
    const startPauseBtn = document.getElementById('start-pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const presetBtns = document.querySelectorAll('.time-btn');
    const progressRing = document.querySelector('.progress-ring__indicator');

    // --- SVG Circle Calculation ---
    const radius = progressRing.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
    progressRing.style.strokeDashoffset = circumference;

    // --- Timer State ---
    let timerId = null;
    let isRunning = false;
    let totalDuration = 25 * 60; // Default to 25 minutes
    let timeLeft = totalDuration;

    /**
     * Updates the progress ring based on the time left.
     */
    function updateProgress() {
        const progress = (totalDuration - timeLeft) / totalDuration;
        const offset = circumference - progress * circumference;
        progressRing.style.strokeDashoffset = offset;
    }

    /**
     * Updates the timer display (MM:SS) and the page title.
     */
    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        document.title = `${timerDisplay.textContent} - Focus Timer`;
        updateProgress();
    }

    /**
     * Sets a new timer duration and resets the state.
     */
    function setTimer(minutes) {
        if (isRunning) {
            pauseTimer();
        }
        totalDuration = minutes * 60;
        timeLeft = totalDuration;
        updateDisplay();
    }

    /**
     * Starts the countdown.
     */
    function startTimer() {
        isRunning = true;
        startPauseBtn.textContent = 'PAUSE';

        timerId = setInterval(() => {
            timeLeft--;
            updateDisplay();

            if (timeLeft <= 0) {
                pauseTimer();
                // Optionally, play a sound here
                // alert("Time's up!");
            }
        }, 1000);
    }

    /**
     * Pauses the countdown.
     */
    function pauseTimer() {
        clearInterval(timerId);
        isRunning = false;
        startPauseBtn.textContent = 'START';
    }
    
    // --- Event Listeners ---

    // Start/Pause button toggles the timer
    startPauseBtn.addEventListener('click', () => {
        if (isRunning) {
            pauseTimer();
        } else {
            startTimer();
        }
    });

    // Reset button sets the timer back to its starting duration
    resetBtn.addEventListener('click', () => {
        setTimer(totalDuration / 60);
    });

    // Preset buttons set a new duration
    presetBtns.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button style
            presetBtns.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const newTime = parseInt(button.dataset.time, 10);
            setTimer(newTime);
        });
    });

    // --- Initial Setup ---
    updateDisplay(); // Show the initial time
});