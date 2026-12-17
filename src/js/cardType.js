function getCardType(cardNumber) {
  const cleaned = cardNumber.replace(/\D/g, '');

  if (/^4/.test(cleaned)) return 'visa';

  // МИР: 2200–2204 — проверяем ДО MasterCard,
  // потому что диапазон 22xx пересекается с 2[2-7]
  if (/^220[0-4]/.test(cleaned)) return 'mir';

  // MasterCard: 51–55 и 2221–2720
  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(cleaned)) return 'mastercard';

  if (/^3[47]/.test(cleaned)) return 'amex';
  if (/^(6011|64[4-9]|65)/.test(cleaned)) return 'discover';
  if (/^35(2[8-9]|[3-8])/.test(cleaned)) return 'jcb';
  if (/^(30[0-5]|36|38)/.test(cleaned)) return 'diners';
  if (/^(50|5[6-8]|6)/.test(cleaned)) return 'maestro';

  return 'unknown';
}

module.exports = { getCardType };