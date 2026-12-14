import BigInteger from "../numbers/BigInteger.js";

export default class CalculationEngine {
  number(value) { return BigInteger.from(value); }
  add(a, b) { return BigInteger.from(a).add(b); }
  subtract(a, b) { return BigInteger.from(a).subtract(b); }
  multiply(a, b) { return BigInteger.from(a).multiply(b); }
  divide(a, b) { return BigInteger.from(a).divmod(b).quotient; }
  modulo(a, b) { return BigInteger.from(a).divmod(b).remainder; }
  compare(a, b) { return BigInteger.from(a).compare(b); }
  isEven(a) { return BigInteger.from(a).isEven(); }
  isZero(a) { return BigInteger.from(a).isZero(); }
  toString(a) { return BigInteger.from(a).toString(); }
}
