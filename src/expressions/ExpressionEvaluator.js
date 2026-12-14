import Tokenizer from "./Tokenizer.js";

export default class ExpressionEvaluator {
  constructor(engine) {
    if (!engine) throw new TypeError("ExpressionEvaluator requires a CalculationEngine");
    this.engine = engine;
    this.tokenizer = new Tokenizer();
  }

  evaluate(source) {
    const tokens = this.tokenizer.tokenize(source);
    let position = 0;
    const peek = () => tokens[position];
    const take = (type) => {
      if (peek().type !== type) throw new SyntaxError(`Expected "${type}", got "${peek().type}"`);
      return tokens[position++];
    };
    const expression = () => {
      let value = term();
      while (peek().type === "+" || peek().type === "-") {
        const op = tokens[position++].type;
        const right = term();
        value = op === "+" ? this.engine.add(value, right) : this.engine.subtract(value, right);
      }
      return value;
    };
    const term = () => {
      let value = unary();
      while (peek().type === "*" || peek().type === "/") {
        const op = tokens[position++].type;
        const right = unary();
        value = op === "*" ? this.engine.multiply(value, right) : this.engine.divide(value, right);
      }
      return value;
    };
    const unary = () => {
      if (peek().type === "+") { take("+"); return unary(); }
      if (peek().type === "-") { take("-"); return this.engine.subtract(0, unary()); }
      return primary();
    };
    const primary = () => {
      if (peek().type === "number") return this.engine.number(take("number").value);
      if (peek().type === "(") {
        take("(");
        const value = expression();
        take(")");
        return value;
      }
      throw new SyntaxError(`Unexpected token "${peek().value}"`);
    };
    const result = expression();
    if (peek().type !== "eof") throw new SyntaxError(`Unexpected token "${peek().value}"`);
    return result;
  }
}
