const spamHour = document.querySelector(".hour");

function clock() {
  let h = new Date().getHours().toString().padStart(2, "0");
  let mm = new Date().getMinutes().toString().padStart(2, "0");
  let ss = new Date().getSeconds().toString().padStart(2, "0");

  spamHour.textContent = `${h}:${mm}:${ss}`;
}

setInterval(clock,1000);
