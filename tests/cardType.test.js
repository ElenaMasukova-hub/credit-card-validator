const { getCardType } = require('../src/js/cardType');

describe('getCardType', () => {
  test('Visa', () => {
    expect(getCardType('4111111111111111')).toBe('visa');
  });

  test('MasterCard', () => {
    expect(getCardType('5555555555554444')).toBe('mastercard');
  });

  test('МИР', () => {
    expect(getCardType('2200000000000004')).toBe('mir');
  });

  test('American Express', () => {
    expect(getCardType('378282246310005')).toBe('amex');
  });

  test('Discover', () => {
    expect(getCardType('6011111111111117')).toBe('discover');
  });

  test('JCB', () => {
    expect(getCardType('3530111333300000')).toBe('jcb');
  });

  test('Diners Club', () => {
    expect(getCardType('30569309025904')).toBe('diners');
  });

  test('Maestro', () => {
    expect(getCardType('5019717010103742')).toBe('maestro');
  });

  test('неизвестная система', () => {
    expect(getCardType('9999999999999999')).toBe('unknown');
  });
});