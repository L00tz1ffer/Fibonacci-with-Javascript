export default class Factorial {
  constructor(engine) { this.engine = engine; }
  calculate(value) {
    const n = this.engine.number(value);
    if (this.engine.compare(n, 0) < 0) throw new RangeError("Factorial is defined here for non-negative integers");
    let result = this.engine.number(1);
    for (let i = this.engine.number(2); this.engine.compare(i, n) <= 0; i = this.engine.add(i, 1)) {
      result = this.engine.multiply(result, i);
    }
    return result;
  }
}
