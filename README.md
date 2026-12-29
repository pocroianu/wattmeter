# Wattmeter

[Open Wattmeter](https://pocroianu.net/wattmeter/) to estimate your PC's electricity costs in RON. Your inputs stay in the browser.

Enter measured power in watts, active hours per day and your all-in price per kWh. Set idle power to zero if you shut down after use. The example profiles and tariff are illustrative. Each chart bar represents one hour, grouped by activity. The 30-day and 365-day estimates assume a fixed schedule, exclude fixed fees and round independently to bani.

## Run locally

Use Node.js 24+ and run `npm ci` followed by `npm start`, then open http://127.0.0.1:4187/. Run `node --test web.test.mjs` to check the WebAssembly calculations.

## Build

Blood supplies energy and billing logic in main.blood. The browser runs meter.js, compiled from Blood through LLVM, WebAssembly and Binaryen. WebAssembly compilation is blocked by the live site's content security policy. The generated static JavaScript uses 32-bit inputs and outputs within the UI limits and 64-bit intermediate products. The WebAssembly reference module is retained for parity tests.

With Blood 0.0.26 and uv on PATH, run `node build-web.mjs` to check Blood, run VM tests and regenerate meter.wasm and meter.js. Set BLOOD to the compiler path if needed. The LLVM extraction depends on this compiler version. Run npm test and commit both outputs after changing calculations.

[Blood UI](https://github.com/pocroianu/blood-ui) provides control logic compiled from Blood and native DOM bindings. HTML and CSS define the layout. app.js connects the controls, themes, profiles, chart, formatting and calculated results. Neither project requires React. Run npm run build to bundle into dist. GitHub Actions tests and deploys on push to main.

## Performance checks

Run `node benchmark.mjs` to compare plain JavaScript Number arithmetic, static Blood output and the WebAssembly API. Each of 15 timed batches after three warmups sums 409,600 energy and cost pairs from identical inputs. The harness checks the sums. WebAssembly uses BigInt arguments and converts results back to Number. These timings include API overhead and do not measure native Blood speed.

The Windows native experiment is optional. build.cmd expects Blood in ../.toolchain/bin and LLVM-MinGW in ../.llvm/bin. Run it before node --test test.mjs to exercise the local /estimate endpoint. The published app uses no backend.
