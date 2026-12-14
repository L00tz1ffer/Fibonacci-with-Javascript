export default class PlotData {
  constructor(title = "Algorithm comparison") {
    this.title = title;
    this.series = [];
  }

  addSeries(name, values) {
    this.series.push({ name, values: values.map((value, step) => ({ step, value: String(value) })) });
    return this;
  }

  toJSON() {
    return { title: this.title, xKey: "step", series: this.series };
  }
}
