const round = (n) => Math.round(n * 10) / 10;

const toFahrenheit = (c) => round((c * 9) / 5 + 32);
const toCelsius = (f) => round(((f - 32) * 5) / 9);

export { toFahrenheit, toCelsius };
