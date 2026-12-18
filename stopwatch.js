// variables 
const timer = document.getElementById('timer');
const stopStartBtn = document.querySelector('#stopStartBtn');
const reset = document.querySelector('#reset');

// variables for the values 

let seconds = 0;
let minutes = 0;
let hour = 0;

function stopWatch () {
    seconds = seconds + 1;

    if (seconds / 60 === 1) {
      seconds = 0;
      minutes ++;

      if (minutes / 60 === 1) {
        minutes = 0
        hour ++;

      }
      
    }

    let displayTimer = document.getElementById("timer").innerText = hour + ":" + minutes + ":" + seconds;
}

window.setInterval(stopWatch, 1000)