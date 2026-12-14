export default class Fibonacci {
  constructor(engine) {
    if (!engine) throw new TypeError("Fibonacci requires a CalculationEngine");
    this.engine = engine;
  }

  *sequence({ count = 10, a = 0, b = 1 } = {}) {
    if (!Number.isSafeInteger(count) || count < 0) throw new RangeError("count must be a non-negative safe integer");
    let previous = this.engine.number(a);
    let current = this.engine.number(b);
    for (let i = 0; i < count; i++) {
      yield previous;
      [previous, current] = [current, this.engine.add(previous, current)];
    }
  }

  at(index) {
    if (!Number.isSafeInteger(index) || index < 0) throw new RangeError("index must be a non-negative safe integer");
    let a = this.engine.number(0), b = this.engine.number(1);
    for (let i = 0; i < index; i++) [a, b] = [b, this.engine.add(a, b)];
    return a;
  }
}
