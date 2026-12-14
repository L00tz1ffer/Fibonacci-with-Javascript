import BigInteger from "./BigInteger.js";

function gcd(a, b) {
  let x = BigInteger.from(a).abs();
  let y = BigInteger.from(b).abs();
  while (!y.isZero()) {
    const r = x.divmod(y).remainder.abs();
    x = y;
    y = r;
  }
  return x;
}

export default class Rational {
  constructor(numerator, denominator = 1) {
    let n = BigInteger.from(numerator);
    let d = BigInteger.from(denominator);
    if (d.isZero()) throw new RangeError("Denominator cannot be zero");
    if (d.compare(0) < 0) { n = n.negate(); d = d.negate(); }
    const factor = gcd(n, d);
    this.numerator = n.divmod(factor).quotient;
    this.denominator = d.divmod(factor).quotient;
  }
  static from(value) { return value instanceof Rational ? value : new Rational(value); }
  add(value) {
    const b = Rational.from(value);
    return new Rational(this.numerator.multiply(b.denominator).add(b.numerator.multiply(this.denominator)), this.denominator.multiply(b.denominator));
  }
  subtract(value) { const b = Rational.from(value); return this.add(new Rational(b.numerator.negate(), b.denominator)); }
  multiply(value) {
    const b = Rational.from(value);
    return new Rational(this.numerator.multiply(b.numerator), this.denominator.multiply(b.denominator));
  }
  divide(value) {
    const b = Rational.from(value);
    if (b.numerator.isZero()) throw new RangeError("Division by zero");
    return new Rational(this.numerator.multiply(b.denominator), this.denominator.multiply(b.numerator));
  }
  toString() { return this.denominator.compare(1) === 0 ? this.numerator.toString() : `${this.numerator}/${this.denominator}`; }
}
