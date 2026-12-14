export default class Tokenizer {
  tokenize(source) {
    const tokens = [];
    let i = 0;
    while (i < source.length) {
      const ch = source[i];
      if (/\s/.test(ch)) { i++; continue; }
      if ("+-*/()".includes(ch)) { tokens.push({ type: ch, value: ch }); i++; continue; }
      if (/\d/.test(ch)) {
        let start = i++;
        while (i < source.length && /\d/.test(source[i])) i++;
        tokens.push({ type: "number", value: source.slice(start, i) });
        continue;
      }
      throw new SyntaxError(`Unexpected character "${ch}" at position ${i}`);
    }
    tokens.push({ type: "eof", value: "" });
    return tokens;
  }
}
