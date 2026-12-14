export default class BenchmarkRunner {
  async run(name, task, { iterations = 1 } = {}) {
    if (typeof task !== "function") throw new TypeError("task must be a function");
    if (!Number.isSafeInteger(iterations) || iterations < 1) throw new RangeError("iterations must be positive");
    const samples = [];
    let result;
    for (let i = 0; i < iterations; i++) {
      const start = performance.now();
      result = await task();
      samples.push(performance.now() - start);
    }
    const sorted = [...samples].sort((a, b) => a - b);
    return {
      name, iterations, samplesMs: samples,
      minMs: sorted[0],
      maxMs: sorted.at(-1),
      meanMs: samples.reduce((sum, n) => sum + n, 0) / samples.length,
      medianMs: sorted[Math.floor(sorted.length / 2)],
      result
    };
  }
}
