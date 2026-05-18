import { CurrencyPanPipe } from './currency-pan.pipe';

describe('CurrencyPanPipe', () => {
  const pipe = new CurrencyPanPipe();

  it('should create', () => {
    expect(pipe).toBeTruthy();
  });

  it('should format whole amounts with two decimal places', () => {
    expect(pipe.transform(1500)).toBe('$1,500.00');
  });

  it('should format amounts with one decimal', () => {
    expect(pipe.transform(1234.5)).toBe('$1,234.50');
  });

  it('should format zero', () => {
    expect(pipe.transform(0)).toBe('$0.00');
  });

  it('should format amounts at the maximum limit', () => {
    expect(pipe.transform(50000)).toBe('$50,000.00');
  });

  it('should format small amounts at minimum limit', () => {
    expect(pipe.transform(500)).toBe('$500.00');
  });
});
