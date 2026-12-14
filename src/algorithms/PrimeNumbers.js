export default class PrimeNumbers {
  constructor(engine) { this.engine = engine; }
  isPrime(value) {
    const n = this.engine.number(value);
    if (this.engine.compare(n, 2) < 0) return false;
    if (this.engine.compare(n, 2) === 0) return true;
    if (this.engine.isEven(n)) return false;
    for (let divisor = this.engine.number(3);
      this.engine.compare(this.engine.multiply(divisor, divisor), n) <= 0;
      divisor = this.engine.add(divisor, 2)) {
      if (this.engine.isZero(this.engine.modulo(n, divisor))) return false;
    }
    return true;
  }
  *upTo(limit) {
    const end = this.engine.number(limit);
    for (let candidate = this.engine.number(2); this.engine.compare(candidate, end) <= 0; candidate = this.engine.add(candidate, 1)) {
      if (this.isPrime(candidate)) yield candidate;
    }
  }
}
