import test from "node:test";
import assert from "node:assert/strict";
import { BigInteger, CalculationEngine, Fibonacci, Collatz, ExpressionEvaluator, Euclidean } from "../src/index.js";

test("BigInteger arithmetic matches native BigInt reference", () => {
  const cases = [
    ["999999999999999999", "888888888888888888"],
    ["-999999999999999999", "888888888888888888"],
    ["-12345678901234567890", "-987654321"],
    ["10000000000000000", "9999999"]
  ];
  for (const [a, b] of cases) {
    const A = BigInt(a), B = BigInt(b);
    assert.equal(new BigInteger(a).add(b).toString(), String(A + B));
    assert.equal(new BigInteger(a).subtract(b).toString(), String(A - B));
    assert.equal(new BigInteger(a).multiply(b).toString(), String(A * B));
    if (B !== 0n) {
      const result = new BigInteger(a).divmod(b);
      assert.equal(result.quotient.toString(), String(A / B));
      assert.equal(result.remainder.toString(), String(A % B));
    }
  }
});

test("expression parser handles signs, precedence and parentheses", () => {
  const evaluator = new ExpressionEvaluator(new CalculationEngine());
  assert.equal(evaluator.evaluate("+7-3").toString(), "4");
  assert.equal(evaluator.evaluate("7+-3").toString(), "4");
  assert.equal(evaluator.evaluate("-7+3").toString(), "-4");
  assert.equal(evaluator.evaluate("2+3*4").toString(), "14");
  assert.equal(evaluator.evaluate("7-(3+2)").toString(), "2");
});

test("Fibonacci sequence uses the calculation engine", () => {
  const fibonacci = new Fibonacci(new CalculationEngine());
  assert.deepEqual([...fibonacci.sequence({ count: 10 })].map(String), ["0","1","1","2","3","5","8","13","21","34"]);
  assert.equal(fibonacci.at(100).toString(), "354224848179261915075");
});

test("Collatz sequence for seven reaches one in sixteen steps", () => {
  const collatz = new Collatz(new CalculationEngine());
  const result = collatz.run("7");
  assert.equal(result.steps, 16);
  assert.equal(result.peak, "52");
  assert.equal(result.sequence.at(-1), "1");
});

test("Euclidean algorithm calculates greatest common divisor", () => {
  const euclidean = new Euclidean(new CalculationEngine());
  assert.equal(euclidean.gcd("12345678901234567890", "90").toString(), "90");
});
