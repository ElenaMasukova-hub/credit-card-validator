const { isValidCardNumber } = require('./luhn');
const { getCardType } = require('./cardType');

function initWidget() {
  const input = document.getElementById('card-input');
  const result = document.getElementById('result');
  const cardIcons = document.querySelectorAll('.card-icon');

  input.addEventListener('input', () => {
    const value = input.value;
    const type = getCardType(value);
    const valid = isValidCardNumber(value);

    cardIcons.forEach((icon) => {
      icon.classList.toggle('active', icon.dataset.type === type);
    });

    if (value.replace(/\D/g, '').length < 13) {
      result.textContent = '';
      result.className = '';
      return;
    }

    if (valid) {
      result.textContent = 'Номер карты валиден';
      result.className = 'valid';
    } else {
      result.textContent = 'Номер карты невалиден';
      result.className = 'invalid';
    }
  });
}

module.exports = { initWidget };