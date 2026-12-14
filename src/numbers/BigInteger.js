const BASE = 10_000_000;
const WIDTH = 7;

export default class BigInteger {
  constructor(sign = 1, limbs = [0]) {
    const normalized = BigInteger.#trim([...limbs]);
    this.sign = normalized.length === 1 && normalized[0] === 0 ? 0 : sign;
    this.limbs = normalized;
  }

  static #trim(values) {
    while (values.length > 1 && values.at(-1) === 0) values.pop();
    return values.length ? values : [0];
  }

  static from(value) {
    if (value instanceof BigInteger) return new BigInteger(value.sign, value.limbs);
    const raw = String(value).trim();
    if (!/^[+-]?\d+$/.test(raw)) throw new TypeError(`Invalid integer: ${raw}`);
    const negative = raw.startsWith("-");
    const digits = raw.replace(/^[+-]/, "").replace(/^0+(?=\d)/, "");
    const limbs = [];
    for (let end = digits.length; end > 0; end -= WIDTH) {
      limbs.push(Number(digits.slice(Math.max(0, end - WIDTH), end)));
    }
    return new BigInteger(negative ? -1 : 1, limbs);
  }

  static zero() { return BigInteger.from("0"); }
  static one() { return BigInteger.from("1"); }
  isZero() { return this.sign === 0; }
  isEven() { return this.isZero() || this.limbs[0] % 2 === 0; }
  abs() { return new BigInteger(this.isZero() ? 0 : 1, this.limbs); }
  negate() { return new BigInteger(-this.sign, this.limbs); }

  static #compareAbs(a, b) {
    if (a.limbs.length !== b.limbs.length) return Math.sign(a.limbs.length - b.limbs.length);
    for (let i = a.limbs.length - 1; i >= 0; i--) {
      if (a.limbs[i] !== b.limbs[i]) return Math.sign(a.limbs[i] - b.limbs[i]);
    }
    return 0;
  }

  compare(value) {
    const b = BigInteger.from(value);
    if (this.sign !== b.sign) return Math.sign(this.sign - b.sign);
    if (!this.sign) return 0;
    return this.sign * BigInteger.#compareAbs(this, b);
  }

  static #addAbs(a, b) {
    const out = [];
    let carry = 0;
    for (let i = 0; i < Math.max(a.length, b.length) || carry; i++) {
      const sum = (a[i] || 0) + (b[i] || 0) + carry;
      out.push(sum % BASE);
      carry = Math.floor(sum / BASE);
    }
    return BigInteger.#trim(out);
  }

  static #subtractAbs(a, b) {
    const out = [];
    let borrow = 0;
    for (let i = 0; i < a.length; i++) {
      let value = a[i] - (b[i] || 0) - borrow;
      borrow = value < 0 ? 1 : 0;
      if (borrow) value += BASE;
      out.push(value);
    }
    return BigInteger.#trim(out);
  }

  add(value) {
    const b = BigInteger.from(value);
    if (!this.sign) return b;
    if (!b.sign) return this;
    if (this.sign === b.sign) return new BigInteger(this.sign, BigInteger.#addAbs(this.limbs, b.limbs));
    const cmp = BigInteger.#compareAbs(this, b);
    if (!cmp) return BigInteger.zero();
    return cmp > 0
      ? new BigInteger(this.sign, BigInteger.#subtractAbs(this.limbs, b.limbs))
      : new BigInteger(b.sign, BigInteger.#subtractAbs(b.limbs, this.limbs));
  }

  subtract(value) { return this.add(BigInteger.from(value).negate()); }

  multiply(value) {
    const b = BigInteger.from(value);
    if (!this.sign || !b.sign) return BigInteger.zero();
    const out = Array(this.limbs.length + b.limbs.length).fill(0);
    for (let i = 0; i < this.limbs.length; i++) {
      let carry = 0;
      for (let j = 0; j < b.limbs.length || carry; j++) {
        const index = i + j;
        const current = out[index] + this.limbs[i] * (b.limbs[j] || 0) + carry;
        out[index] = current % BASE;
        carry = Math.floor(current / BASE);
      }
    }
    return new BigInteger(this.sign * b.sign, BigInteger.#trim(out));
  }

  divideSmall(divisor) {
    if (!Number.isInteger(divisor) || divisor <= 0 || divisor >= BASE) {
      throw new RangeError("divisor must be an integer between 1 and BASE - 1");
    }
    let remainder = 0;
    const out = Array(this.limbs.length).fill(0);
    for (let i = this.limbs.length - 1; i >= 0; i--) {
      const current = remainder * BASE + this.limbs[i];
      out[i] = Math.floor(current / divisor);
      remainder = current % divisor;
    }
    return {
      quotient: new BigInteger(this.sign, out),
      remainder: this.sign < 0 ? -remainder : remainder
    };
  }

  divmod(value) {
    const divisor = BigInteger.from(value);
    if (!divisor.sign) throw new RangeError("Division by zero");
    const a = this.abs();
    const b = divisor.abs();
    if (BigInteger.#compareAbs(a, b) < 0) {
      return { quotient: BigInteger.zero(), remainder: this };
    }
    let remainder = BigInteger.zero();
    const quotient = Array(a.limbs.length).fill(0);
    for (let i = a.limbs.length - 1; i >= 0; i--) {
      remainder = new BigInteger(1, [a.limbs[i], ...remainder.limbs]);
      let low = 0, high = BASE - 1, digit = 0;
      while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const product = b.multiplySmall(mid);
        if (BigInteger.#compareAbs(product, remainder) <= 0) {
          digit = mid;
          low = mid + 1;
        } else high = mid - 1;
      }
      quotient[i] = digit;
      if (digit) remainder = new BigInteger(1, BigInteger.#subtractAbs(remainder.limbs, b.multiplySmall(digit).limbs));
    }
    return {
      quotient: new BigInteger(this.sign * divisor.sign, quotient),
      remainder: new BigInteger(this.sign, remainder.limbs)
    };
  }

  multiplySmall(value) {
    if (!Number.isInteger(value) || value < 0 || value >= BASE) {
      throw new RangeError("multiplier must be an integer between 0 and BASE - 1");
    }
    if (!value || !this.sign) return BigInteger.zero();
    const out = [];
    let carry = 0;
    for (const limb of this.limbs) {
      const current = limb * value + carry;
      out.push(current % BASE);
      carry = Math.floor(current / BASE);
    }
    while (carry) {
      out.push(carry % BASE);
      carry = Math.floor(carry / BASE);
    }
    return new BigInteger(this.sign, out);
  }

  toString() {
    if (!this.sign) return "0";
    const body = String(this.limbs.at(-1)) +
      this.limbs.slice(0, -1).reverse().map((n) => String(n).padStart(WIDTH, "0")).join("");
    return (this.sign < 0 ? "-" : "") + body;
  }

  toJSON() { return this.toString(); }
}
