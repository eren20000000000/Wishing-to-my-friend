let Time = document.getElementById("Time");

function updateTime() {
    let now = new Date();
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    Time.textContent = `${hours}:${minutes}:${seconds}`;
}

// Update the time immediately
updateTime();

// Update the time every second
setInterval(updateTime, 1000);