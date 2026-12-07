// conectando os botoes e adicionando a duncao de onclick nos botoes.
document.getElementById('start').addEventListener('click', start);
document.getElementById('pause').addEventListener('click', pause);
document.getElementById('stop').addEventListener('click', stop);
let hours = 0;
let minutes = 0;
let seconds = 0;
let interval;
function start() {
    if (interval) {
        return;
    }
    interval = setInterval(counting, 1000);
}
function pause() {
    clearInterval(interval);
    interval = null;
}
function stop() {
    clearInterval(interval);
    interval = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    document.getElementById('counter').innerText = `${twoDigits(hours)}:${twoDigits(minutes)}:${twoDigits(seconds)}`;
}
function counting() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
        if (minutes === 60) {
            minutes = 0;
            hours++;
        }
    }
    document.getElementById('counter').innerText = `${twoDigits(hours)}:${twoDigits(minutes)}:${twoDigits(seconds)}`;
}
function twoDigits(digit) {
    if (digit < 10) {
        return ('0' + digit);
    }
    else {
        return (digit)
    }
}
