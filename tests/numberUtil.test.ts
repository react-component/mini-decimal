import { getNumberPrecision } from '../src/numberUtil';

describe('getNumberPrecision', () => {
  it('ignores surrounding whitespace but counts trailing decimal zeros', () => {
    expect(getNumberPrecision(' 1.20 ')).toBe(2);
    expect(getNumberPrecision('-.5\t')).toBe(1);
    expect(getNumberPrecision('1. ')).toBe(0);
  });
});
