let startTime;
let elapsedTime = 0;
let timerInterval;
let laps = [];

const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const msDisplay = document.querySelector('.ms');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');

function timeToString(time) {
    let diffInHrs = time / 3600000;
    let hh = Math.floor(diffInHrs);

    let diffInMin = (diffInHrs - hh) * 60;
    let mm = Math.floor(diffInMin);

    let diffInSec = (diffInMin - mm) * 60;
    let ss = Math.floor(diffInSec);

    let diffInMs = (diffInSec - ss) * 100;
    let ms = Math.floor(diffInMs);

    let formattedHH = hh.toString().padStart(2, "0");
    let formattedMM = mm.toString().padStart(2, "0");
    let formattedSS = ss.toString().padStart(2, "0");
    let formattedMS = ms.toString().padStart(2, "0");

    return { formattedHH, formattedMM, formattedSS, formattedMS };
}

function print(time) {
    const { formattedHH, formattedMM, formattedSS, formattedMS } = timeToString(time);
    hoursDisplay.innerHTML = formattedHH;
    minutesDisplay.innerHTML = formattedMM;
    secondsDisplay.innerHTML = formattedSS;
    msDisplay.innerHTML = `.${formattedMS}`;
}

function start() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function printTime() {
        elapsedTime = Date.now() - startTime;
        print(elapsedTime);
    }, 10);
    showButton("STOP");
}

function stop() {
    clearInterval(timerInterval);
    showButton("START");
}

function reset() {
    clearInterval(timerInterval);
    print(0);
    elapsedTime = 0;
    laps = [];
    lapsList.innerHTML = "";
    showButton("START");
}

function lap() {
    const { formattedHH, formattedMM, formattedSS, formattedMS } = timeToString(elapsedTime);
    const lapTime = `${formattedHH}:${formattedMM}:${formattedSS}.${formattedMS}`;
    laps.push(lapTime);
    
    const li = document.createElement("li");
    li.innerHTML = `<span>Lap ${laps.length}</span> <span>${lapTime}</span>`;
    lapsList.prepend(li);
}

function showButton(buttonKey) {
    if (buttonKey === "STOP") {
        startBtn.disabled = true;
        stopBtn.disabled = false;
        lapBtn.disabled = false;
    } else {
        startBtn.disabled = false;
        stopBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

// Event Listeners
startBtn.addEventListener("click", start);
stopBtn.addEventListener("click", stop);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", lap);
