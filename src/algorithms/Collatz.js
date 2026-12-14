export default class Collatz {
  constructor(engine) {
    if (!engine) throw new TypeError("Collatz requires a CalculationEngine");
    this.engine = engine;
  }

  *sequence(start, { maxSteps = 100000 } = {}) {
    let n = this.engine.number(start);
    if (this.engine.compare(n, 0) <= 0) throw new RangeError("Collatz start must be a positive integer");
    let steps = 0;
    yield n;
    while (!this.engine.compare(n, 1) === 0) {
      if (steps++ >= maxSteps) throw new RangeError("Collatz maxSteps reached");
      if (this.engine.isEven(n)) n = this.engine.divide(n, 2);
      else n = this.engine.add(this.engine.multiply(n, 3), 1);
      yield n;
      if (this.engine.compare(n, 1) === 0) break;
    }
  }

  run(start, options = {}) {
    const values = [];
    let peak = this.engine.number(start);
    for (const value of this.sequence(start, options)) {
      values.push(value.toString());
      if (this.engine.compare(value, peak) > 0) peak = value;
    }
    return { start: this.engine.toString(start), steps: values.length - 1, peak: peak.toString(), sequence: values };
  }
}
