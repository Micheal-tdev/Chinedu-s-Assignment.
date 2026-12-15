/* Click counter mini project */

const countDisplay = document.querySelector("#count");
const minusDisplay = document.querySelector("#minus");
const resetDisplay = document.querySelector("#reset");
const plusDisplay = document.querySelector("#plus");

let count = 0;

function updateDisplay() {
  countDisplay.textContent = count;
}

plusDisplay.addEventListener("click", function () {
  count++;
  updateDisplay();
});

minusDisplay.addEventListener("click", function () {
  if (count > 0) {
    count--;
    updateDisplay();
  }
});

resetDisplay.addEventListener("click", function () {
  count = 0;
  updateDisplay();
});
