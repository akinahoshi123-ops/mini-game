const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');

let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

guessBtn.addEventListener('click', () => {
  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = 'Vui lòng nhập số hợp lệ từ 1 đến 100.';
    return;
  }

  attempts++;
  attemptsDisplay.textContent = `Số lần đoán: ${attempts}`;

  if (guess === secretNumber) {
    message.textContent = `🎉 Chính xác! Số bí mật là ${secretNumber}. Bạn đoán đúng sau ${attempts} lần.`;
    guessBtn.disabled = true;
    guessInput.disabled = true;
  } else if (guess < secretNumber) {
    message.textContent = 'Số bạn đoán quá nhỏ. Thử số lớn hơn.';
  } else {
    message.textContent = 'Số bạn đoán quá lớn. Thử số nhỏ hơn.';
  }

  guessInput.value = '';
  guessInput.focus();
});
