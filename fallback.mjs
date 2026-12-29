// Same bounded, nonnegative inputs and integer rounding as main.blood.
export const fallback = {
  energy: (watts, hours) => watts * hours,
  cost: (wh, rate, days) => (wh * rate * days + 5000n) / 10000n,
}
