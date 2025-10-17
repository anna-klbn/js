const guessInput = document.querySelector("#guessInput");
const checkButton = document.querySelector("#checkButton");
const restartButton = document.querySelector("#restartButton");
const message = document.querySelector("#message");
const attemptsDisplay = document.querySelector("#attempts");


let secretNumber = Math.floor(Math.random() * (100 - 1) + 1);
let attempts = 0;

checkButton.addEventListener("click", function () {
  const userGuess = Number(guessInput.value);

    if (!userGuess || userGuess < 1 || userGuess > 100) {
        message.textContent = "Введи число від 1 до 100!";
        return;
    }

    attempts++;
    attemptsDisplay.textContent = attempts;

    if (userGuess === secretNumber) {
    message.textContent = "🎉 Вітаю! Ти вгадав(ла) число ${secretNumber} за ${attempts} спроб.";
    checkButton.disabled = true;
    guessInput.disabled = true;
  } else if (userGuess < secretNumber) {
    message.textContent = "Спробуй більше число ⬆️";
  } else {
    message.textContent = "Спробуй менше число ⬇️";
  }

  guessInput.value = "";
  guessInput.focus();
})

restartButton.addEventListener("click", function () {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  attemptsDisplay.textContent = attempts;
  message.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  checkButton.disabled = false;
  guessInput.focus();
});



