import { BigIntDecimal, NumberDecimal } from '../src/MiniDecimal';

describe('Multiple', () => {
  it('keeps fractional digits from both factors without BigInt', () => {
    expect(new NumberDecimal('1.1').multi('1.1').toString()).toBe('1.21');
    expect(new NumberDecimal('0.03').multi('0.04').toString()).toBe('0.0012');
  });

  it('handles products beyond the toFixed precision limit', () => {
    expect(new NumberDecimal(1e-60).multi(1e-60).toNumber()).toBe(1e-120);
  });

  it('both decimal', () => {
    const num = new BigIntDecimal('1.1').multi('1.1');

    expect(num.toString()).toEqual('1.21');
  });

  it('int & decimal', () => {
    const num = new BigIntDecimal('111').multi('0.2');

    expect(num.toString()).toEqual('22.2');
  });

  it('small decimal', () => {
    const num = new BigIntDecimal('0.03').multi('0.04');

    expect(num.toString()).toEqual('0.0012');
  });
});
