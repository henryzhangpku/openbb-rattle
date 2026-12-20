# OpenBB in Rattle · Financial statements lab

**[When does revenue growth turn into profit?](https://henryzhangpku.github.io/openbb-rattle/)**

Change sales growth and gross margin for a fictional business. Inspect twelve quarters of operating leverage. Runs in your browser without registration, installation or API keys. [Open the interactive lab →](https://henryzhangpku.github.io/openbb-rattle/)

## Try an experiment

Set growth to zero and margin to 36%. In quarter three, operating income reaches zero. Copy a scenario link or download all 12 observations as CSV.

## Model and limits

Quarter one starts at $100 million of sales. Sales compound at the selected quarterly rate. Gross profit is sales times gross margin. Operating expenses start at $34 million and rise by $1 million each quarter. Operating income subtracts those expenses from gross profit. All amounts are in millions of dollars.

The [Rattle source and test](src/model.rt) use [Anthropic’s Rust dialect](https://github.com/anthropics/rattle/tree/main/rattle/tests/dialect). The build removes the dialect attribute and compiles with rustc to WebAssembly. Native Rattle compilation and formal verification have not been established.

## Rebuild

Install a current Rust toolchain, then run

```sh
rustup target add wasm32-unknown-unknown
./build.sh
```

This runs the model test and rebuilds docs/model.wasm. Serve docs/ over HTTP to preview locally. The first and second controls accept integer values from -6 to 12 and 10 to 75, respectively.

## Credits

[ openbq-org/OpenBB ](https://github.com/openbq-org/OpenBB) inspired the topic. [Anthropic’s Rattle](https://github.com/anthropics/rattle) provides the language design. This independent educational model is an original implementation of a small example. It does not reproduce the upstream platform, use its code or imply endorsement. Fictional data only. No trades or live models.

[Awesome Rattle Finance](https://github.com/henryzhangpku/awesome-rattle-finance) · [Browse all labs](https://henryzhangpku.github.io/awesome-rattle-finance/) · [Apache 2.0](LICENSE)
