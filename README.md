# Wattmeter

[Open Wattmeter](https://pocroianu.net/wattmeter/) to estimate your PC's electricity costs in RON. Your inputs stay in the browser.

Enter measured power in watts, active hours per day and your all-in price per kWh. Enable Shut down after use to exclude idle power. The example profiles and tariff are illustrative. Each chart bar represents one hour, grouped by activity. The 30-day and 365-day estimates assume a fixed schedule, exclude fixed fees and round independently to bani.

## Architecture

Wattmeter is built in pure **Blood 0.0.30** + [Blood Web](https://github.com/anomalyco/blood-web), using [Blood UI](https://github.com/pocroianu/blood-ui) widgets (`widgets.theme_selector`, `widgets.slider_progress_css`) layered over [Pocroianu UI](https://github.com/pocroianu/ui) styles:

- `src/calc.blood` owns the energy/cost formulas, currency/kWh/rate formatting, decimal parsing, and Blood VM unit tests.
- `src/app.blood` owns the application state, profile presets, paired text + range sliders, 24-hour chart, switch control, theme persistence, and SSR tests.
- `build-blood.mjs` runs `blood test --engine vm` and compiles a portable scalar `wattmeter.wasm` (with SIMD128 lowered so Binaryen `wasm2js` can translate it).
- `build-ui.mjs` translates `wattmeter.wasm` via `wasm2js` and bundles the pinned Blood Web host + `@pocroianu/ui` and `@pocroianu/blood-ui` CSS into `dist/` so the live site runs under strict CSP (`script-src 'self'`, no `'wasm-unsafe-eval'`).

## Development

Use Node.js 24+ and run:

```sh
npm ci
npm test
npm run build
npm run test:browser
```

After editing `src/*.blood`, rebuild `wattmeter.wasm` with Blood 0.0.30 and LLVM wasm32 `clang` available:

```sh
npm run build:blood
```

Set `BLOOD_NATIVE` and `LLVM_WASM_BIN` if the toolchain lives outside the default workspace paths. Commit `wattmeter.wasm` and `package.lock`. GitHub Actions runs `npm ci`, `npm test`, `npm run build`, and `npm run test:browser` before deploying to GitHub Pages.
