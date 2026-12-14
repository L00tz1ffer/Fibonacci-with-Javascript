# Fibonacci with JavaScript — Modular Math Engine

This branch introduces a modular arbitrary-precision integer engine. Algorithms use the public `CalculationEngine` interface instead of manipulating digit arrays.

## Architecture

- `src/numbers/BigInteger.js`: signed arbitrary-precision integers. Uses base-10^7 limbs; it does not use native JavaScript `BigInt` for calculations.
- `src/core/CalculationEngine.js`: public arithmetic API.
- `src/algorithms/`: Fibonacci, Collatz (3n+1), factorial, Euclidean GCD and prime-number algorithms.
- `src/expressions/`: tokenizer and expression evaluator with unary signs, parentheses and operator precedence.
- `src/benchmarks/`: repeatable timing measurements.
- `src/visualization/`: portable series data for plotting and overlays.
- `src/numbers/` and `src/structures/`: additional number and mathematical structure types.

## Install and run

Requires Node.js 18 or newer.

```bash
npm test
npm start
```

## Example

```javascript
import { CalculationEngine, Collatz, Fibonacci } from "./src/index.js";

const engine = new CalculationEngine();
const collatz = new Collatz(engine);
const fibonacci = new Fibonacci(engine);

console.log(collatz.run("7"));
console.log(fibonacci.at(100).toString());
```

## Expression evaluation

```javascript
import { CalculationEngine, ExpressionEvaluator } from "./src/index.js";

const evaluator = new ExpressionEvaluator(new CalculationEngine());
console.log(evaluator.evaluate("7+-3").toString()); // 4
console.log(evaluator.evaluate("2+3*4").toString()); // 14
```

Division in the integer engine returns the quotient truncated toward zero. Rational arithmetic is provided separately by `Rational`.

## Plot data and overlays

```javascript
import { CalculationEngine, Collatz, PlotData } from "./src/index.js";

const engine = new CalculationEngine();
const collatz = new Collatz(engine);
const plot = new PlotData("Collatz sequences");

for (const start of ["7", "11", "19"]) {
  plot.addSeries(`start ${start}`, collatz.run(start).sequence);
}

console.log(plot.toJSON());
```

Each series shares the same step axis. A charting front end can draw all series in one chart. Values are retained as decimal strings so large integers are not silently rounded by JavaScript floating-point conversion.

## Important boundaries

The arbitrary-precision engine currently handles integers. `Rational`, `Complex`, vectors, matrices and polynomials are separate domain types; they are not yet fully integrated into a universal mixed-type arithmetic engine. That integration is a later architectural step. Benchmark timings depend on the machine and runtime; compare results only under the same conditions.
