export default class Vector {
  constructor(values = []) { this.values = [...values]; }
  get length() { return this.values.length; }
  add(other) {
    if (this.length !== other.length) throw new RangeError("Vector dimensions must match");
    return new Vector(this.values.map((v, i) => v + other.values[i]));
  }
  scale(factor) { return new Vector(this.values.map((v) => v * factor)); }
  dot(other) {
    if (this.length !== other.length) throw new RangeError("Vector dimensions must match");
    return this.values.reduce((sum, v, i) => sum + v * other.values[i], 0);
  }
}
