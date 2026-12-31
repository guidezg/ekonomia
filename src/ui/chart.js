// Line chart drawn at the real size of its container, so that text keeps its size
// on every screen.

const MIN_LABEL_GAP = 1.9; // Smallest vertical distance between axis labels, in rem

/**
 * @param {Element} container Element with a fixed size, such as .chart.
 * @param {object} options
 * @param {{text: string, column: number, strong?: boolean}[]} options.labels Labels of the
 *   horizontal axis. Fractional columns are allowed.
 * @param {number} options.columns Number of data points per series.
 * @param {number} options.nowColumn Column of the current quarter. Later ones are forecasts.
 * @param {{color: string, values: number[], min?: number[], max?: number[]}[]} options.series
 *   min and max outline the forecast range, starting at nowColumn.
 * @param {{value: number, color: string}[]} options.references Dashed horizontal lines.
 * @param {[number, number]} options.range Values that the vertical axis always includes.
 */
export function drawChart(container, options) {
  const render = () => {
    const { width, height } = container.getBoundingClientRect();
    if (width > 0 && height > 0) container.innerHTML = buildChart(width, height, options);
  };
  container.renderChart = render;
  resizeObserver.observe(container);
  render();
}

const resizeObserver = new ResizeObserver((entries) => {
  for (const { target } of entries) target.renderChart?.();
});

function buildChart(width, height, { labels, columns, nowColumn, series, references, range }) {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const left = 2.9 * rem;
  const right = width - 1 * rem;
  const top = 0.7 * rem;
  const bottom = height - 1.9 * rem;

  const values = [...range, ...series.flatMap((s) => [...s.values, ...(s.min ?? []), ...(s.max ?? [])])];
  const low = Math.floor(Math.min(...values) / 2) * 2;
  const high = Math.ceil(Math.max(...values) / 2) * 2;

  const x = (column) => (left + (column / (columns - 1)) * (right - left)).toFixed(1);
  const y = (value) => (bottom - ((value - low) / (high - low)) * (bottom - top)).toFixed(1);
  const points = (list, from = 0) => list.map((value, i) => `${x(from + i)},${y(value)}`).join(" ");
  const horizontal = (value, attributes) =>
    `<line x1="${left}" x2="${right}" y1="${y(value)}" y2="${y(value)}" ${attributes} />`;

  const maxLabels = Math.max(2, (bottom - top) / (MIN_LABEL_GAP * rem));
  const step = [2, 4, 6, 10, 20].find((size) => (high - low) / size <= maxLabels) ?? 20;

  let svg = "";

  if (nowColumn < columns - 1) {
    svg += `<rect class="chart-future" x="${x(nowColumn)}" y="${top}" width="${right - x(nowColumn)}" height="${bottom - top}" />`;
  }

  for (let value = Math.ceil(low / step) * step; value <= high; value += step) {
    svg += horizontal(value, `class="${value === 0 ? "chart-zero" : "chart-grid"}"`);
    svg += `<text x="${left - 0.5 * rem}" y="${y(value)}" dy="0.35em" text-anchor="end">${value}%</text>`;
  }

  for (const { value, color } of references) {
    svg += horizontal(value, `class="chart-reference" stroke="${color}"`);
  }

  for (const { color, min, max } of series) {
    if (!min) continue;
    const lower = min.map((value, i) => `${x(nowColumn + i)},${y(value)}`).reverse().join(" ");
    svg += `<polygon points="${points(max, nowColumn)} ${lower}" fill="${color}" fill-opacity="0.2" />`;
  }

  for (const { color, values: line } of series) {
    svg += `<polyline class="chart-line forecast" points="${points(line.slice(nowColumn), nowColumn)}" stroke="${color}" />`;
    svg += `<polyline class="chart-line" points="${points(line.slice(0, nowColumn + 1))}" stroke="${color}" />`;
  }

  for (const { color, values: line } of series) {
    line.forEach((value, i) => {
      const radius = i === nowColumn ? 0.32 : 0.23;
      svg += `<circle class="chart-point" cx="${x(i)}" cy="${y(value)}" r="${radius * rem}" fill="${color}" />`;
    });
  }

  for (const { text, column, strong } of labels) {
    svg += `<text class="${strong ? "strong" : ""}" x="${x(column)}" y="${height - 0.45 * rem}" text-anchor="middle">${text}</text>`;
  }

  return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true">${svg}</svg>`;
}
