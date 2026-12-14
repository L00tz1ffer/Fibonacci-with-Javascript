export default class Complex {
  constructor(real = 0, imaginary = 0) {
    this.real = Number(real);
    this.imaginary = Number(imaginary);
    if (!Number.isFinite(this.real) || !Number.isFinite(this.imaginary)) throw new TypeError("Complex parts must be finite numbers");
  }
  add(value) { const b = Complex.from(value); return new Complex(this.real + b.real, this.imaginary + b.imaginary); }
  subtract(value) { const b = Complex.from(value); return new Complex(this.real - b.real, this.imaginary - b.imaginary); }
  multiply(value) {
    const b = Complex.from(value);
    return new Complex(this.real * b.real - this.imaginary * b.imaginary, this.real * b.imaginary + this.imaginary * b.real);
  }
  divide(value) {
    const b = Complex.from(value);
    const denominator = b.real ** 2 + b.imaginary ** 2;
    if (denominator === 0) throw new RangeError("Division by zero");
    return new Complex((this.real * b.real + this.imaginary * b.imaginary) / denominator, (this.imaginary * b.real - this.real * b.imaginary) / denominator);
  }
  static from(value) { return value instanceof Complex ? value : new Complex(value, 0); }
  toString() { return this.imaginary < 0 ? `${this.real} - ${Math.abs(this.imaginary)}i` : `${this.real} + ${this.imaginary}i`; }
}
