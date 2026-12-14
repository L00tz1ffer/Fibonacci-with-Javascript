import { CalculationEngine, Fibonacci, Collatz, ExpressionEvaluator, PlotData } from "./src/index.js";

const engine = new CalculationEngine();
const fibonacci = new Fibonacci(engine);
const collatz = new Collatz(engine);
const expressions = new ExpressionEvaluator(engine);

console.log("7+-3 =", expressions.evaluate("7+-3").toString());
console.log("Fibonacci:", [...fibonacci.sequence({ count: 15 })].map(String).join(", "));
console.log("Collatz(7):", collatz.run("7").sequence.join(" -> "));

const plot = new PlotData("Collatz comparison");
for (const start of ["7", "11", "19"]) {
  plot.addSeries(`start ${start}`, collatz.run(start).sequence);
}
console.log(JSON.stringify(plot.toJSON(), null, 2));
