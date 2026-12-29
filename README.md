# Wattmeter

[Open Wattmeter](https://pocroianu.net/wattmeter/) to estimate your PC's electricity costs in RON. Your inputs stay in the browser.

Enter measured power in watts, active hours per day and your all-in price per kWh. Set idle power to zero if you shut down after use. The example profiles and tariff are illustrative. Each chart bar represents one hour, grouped by activity. The 30-day and 365-day estimates assume a fixed schedule, exclude fixed fees and round independently to bani.

## Run locally

Use Node.js 24+ and run `npm ci` followed by `npm start`, then open http://127.0.0.1:4187/. Run `node --test web.test.mjs` to check the WebAssembly calculations.

## Build

The checked-in meter.wasm contains the energy and cost functions from main.blood. With Blood 0.0.26 and uv on PATH, run `node build-web.mjs` to check and test Blood, extract the two numeric functions from LLVM IR and compile them with Zig 0.15.2. Set BLOOD to the compiler path if needed. The extraction depends on this compiler version. Rebuild and commit meter.wasm after changing the calculations.

The sliders, switch, reset button, cost counter and chart use [Blood UI](https://github.com/pocroianu/blood-ui). Blood UI ships static JavaScript compiled from Blood for browsers with restrictive WebAssembly policies. The app shell, themes and styling use [@pocroianu/ui](https://github.com/pocroianu/ui) with self-hosted Newsreader and Plus Jakarta Sans. Run `npm run build` to bundle it into `dist/`. GitHub Actions tests the module, builds the interface and publishes that directory on each push to main.

The Windows native experiment is optional. build.cmd expects Blood in ../.toolchain/bin and LLVM-MinGW in ../.llvm/bin. Run it before `node --test test.mjs` to exercise the local /estimate endpoint. The published app uses no backend. When WebAssembly is blocked or unavailable, the browser uses the integer JavaScript implementation in fallback.mjs. The footer identifies the active engine.
