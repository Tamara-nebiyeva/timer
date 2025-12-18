
        let hour = 0;
        let minute = 0;
        let second = 0;
        let interval = null;
        function updateDisplay() {
            document.getElementById("hour").textContent = String(hour).padStart(2, '0');
            document.getElementById("minute").textContent = String(minute).padStart(2, '0');
            document.getElementById("second").textContent = String(second).padStart(2, '0');

        }
        function startTimer() {
            if (interval) return;

            interval = setInterval(() => {
                second++;
                if (second === 60) {
                    second = 0;
                    minute++;
                }
                if (minute === 60) {
                    minute = 0;
                    hour++;
                }
                updateDisplay();
            }, 1000);
        }
        function stopTimer() {
            clearInterval(interval);
            interval = null
        }

        function resetTimer() {
            stopTimer();
            hour = 0;
            minute = 0;
            second = 0;
            updateDisplay();
        }

        updateDisplay(); 
    