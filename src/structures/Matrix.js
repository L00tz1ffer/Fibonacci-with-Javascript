export default class Matrix {
  constructor(rows = []) {
    const width = rows[0]?.length ?? 0;
    if (rows.some((row) => row.length !== width)) throw new RangeError("Matrix rows must have equal length");
    this.rows = rows.map((row) => [...row]);
  }
  multiply(other) {
    const aRows = this.rows.length, aCols = this.rows[0]?.length ?? 0;
    const bRows = other.rows.length, bCols = other.rows[0]?.length ?? 0;
    if (aCols !== bRows) throw new RangeError("Matrix dimensions do not match for multiplication");
    const result = Array.from({ length: aRows }, () => Array(bCols).fill(0));
    for (let i = 0; i < aRows; i++) for (let j = 0; j < bCols; j++) for (let k = 0; k < aCols; k++) result[i][j] += this.rows[i][k] * other.rows[k][j];
    return new Matrix(result);
  }
}
