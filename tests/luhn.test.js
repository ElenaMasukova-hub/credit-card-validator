const { isValidCardNumber } = require('../src/js/luhn');

describe('isValidCardNumber', () => {
  test('валидный номер Visa', () => {
    expect(isValidCardNumber('4111111111111111')).toBe(true);
  });

  test('валидный номер MasterCard', () => {
    expect(isValidCardNumber('5555555555554444')).toBe(true);
  });

  test('валидный номер МИР', () => {
    expect(isValidCardNumber('2200000000000004')).toBe(true);
  });

  test('невалидный номер', () => {
    expect(isValidCardNumber('4111111111111112')).toBe(false);
  });

  test('слишком короткий номер', () => {
    expect(isValidCardNumber('123456789')).toBe(false);
  });

  test('номер с пробелами', () => {
    expect(isValidCardNumber('4111 1111 1111 1111')).toBe(true);
  });
});