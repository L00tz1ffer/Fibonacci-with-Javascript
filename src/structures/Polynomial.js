export default class Polynomial {
  constructor(coefficients = []) {
    this.coefficients = [...coefficients];
    while (this.coefficients.length > 1 && this.coefficients.at(-1) === 0) this.coefficients.pop();
  }
  degree() { return this.coefficients.length - 1; }
  evaluate(x) {
    let result = 0;
    for (let i = this.coefficients.length - 1; i >= 0; i--) result = result * x + this.coefficients[i];
    return result;
  }
  add(other) {
    const length = Math.max(this.coefficients.length, other.coefficients.length);
    return new Polynomial(Array.from({ length }, (_, i) => (this.coefficients[i] || 0) + (other.coefficients[i] || 0)));
  }
  multiply(other) {
    const out = Array(this.degree() + other.degree() + 1).fill(0);
    this.coefficients.forEach((a, i) => other.coefficients.forEach((b, j) => { out[i + j] += a * b; }));
    return new Polynomial(out);
  }
}
