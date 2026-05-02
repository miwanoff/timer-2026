const dateInFuture = new Date(2026, 5, 1, 0, 0, 0);

const timerElement = document.getElementById("timer");
const headerElement = document.getElementById("header");

headerElement.innerHTML = "<h2>До початку літа залишилося:</h2>";

let t;

function timer() {
  const date = new Date();
  const ms = dateInFuture - date;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((ms % (1000 * 60)) / 1000);
  timerElement.innerHTML = `Днів: ${days} Годин: ${hours} Секунди: ${seconds}`;
}

t = setInterval(timer, 1000);

