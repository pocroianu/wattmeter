# Wattmeter

[Open Wattmeter](https://pocroianu.net/wattmeter/) to estimate your PC's electricity costs in RON. Your inputs stay in the browser.

Enter measured power in watts, active hours per day and your all-in price per kWh. Enable Shut down after use to exclude idle power. The example profiles and tariff are illustrative. Each chart bar represents one hour, grouped by activity. The 30-day and 365-day estimates assume a fixed schedule, exclude fixed fees and round independently to bani.

## Run locally

Use Node.js 24+ and run `npm ci` followed by `npm start`, then open http://127.0.0.1:4187/. Run `node --test web.test.mjs` to check the WebAssembly calculations.

## Build

[Blood UI](https://github.com/pocroianu/blood-ui/tree/main/components) supplies reusable numeric fields, switches, split charts and the DOM adapter. [Pocroianu UI](https://github.com/pocroianu/ui) supplies the styles and the theme toggle behavior. src/view.blood defines the model transitions, presets, chart data, savings messages and result selectors. src/main.blood supplies the shared billing functions and optional native CLI. The field and output arrays in app.js match the one-based indices in the Blood view. HTML and CSS provide the layout. JavaScript connects native controls, local preferences and number formatting.

Run npm ci first. The workspace references the controls package inside the pinned npm dependency. With Blood 0.0.26, Clang and wasm-ld available, run node build-web.mjs. Set BLOOD, BLOOD_CC and BLOOD_WASM_LD to absolute paths if needed. The script runs checks and VM tests, builds a freestanding library and generates meter.wasm and meter.js using Binaryen. Commit both outputs. The live script policy blocks WebAssembly compilation, so the browser runs the static JavaScript output.

Run npm test, npm run build and npm run test:browser with Chrome installed. Set BROWSERS=chrome,firefox,webkit for multi-engine checks with Playwright browsers installed. GitHub Actions checks the generated calculations and the bundled calculator before deploying to Pages.

## Performance checks

Run `node benchmark.mjs` to compare plain JavaScript Number arithmetic, static Blood output and the WebAssembly API. Each of 15 timed batches after three warmups sums 409,600 energy and cost pairs from identical inputs. The harness checks the sums. Both generated interfaces use 32-bit arguments and results with 64-bit intermediate products. These timings include API overhead and do not measure native Blood speed.

The Windows native experiment is optional. build.cmd expects Blood in ../.toolchain/bin and LLVM-MinGW in ../.llvm/bin. Run it before node --test test.mjs to exercise the local /estimate endpoint. The published app uses no backend.
