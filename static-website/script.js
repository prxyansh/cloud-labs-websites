document.addEventListener('DOMContentLoaded', () => {
    // Display current local time
    const timeDisplay = document.getElementById('time-display');
    
    function updateTime() {
        const now = new Date();
        timeDisplay.textContent = now.toLocaleString();
    }
    
    // Update immediately, then every second
    updateTime();
    setInterval(updateTime, 1000);

    // Display User Agent (Client info)
    const uaDisplay = document.getElementById('ua-display');
    uaDisplay.textContent = navigator.userAgent;
});
