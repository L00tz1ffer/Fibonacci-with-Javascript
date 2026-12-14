export default class Euclidean {
  constructor(engine) { this.engine = engine; }
  gcd(a, b) {
    let x = this.engine.number(a).abs();
    let y = this.engine.number(b).abs();
    while (!this.engine.isZero(y)) {
      const r = this.engine.modulo(x, y).abs();
      x = y;
      y = r;
    }
    return x;
  }
}
