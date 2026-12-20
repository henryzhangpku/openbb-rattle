#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p build
sed '/^#!\[dialect(Rust)\]/d' src/model.rt >build/model.rs
rustc --edition=2024 --test build/model.rs -o build/tests
build/tests
cat >>build/model.rs <<'END'

#[unsafe(no_mangle)]
pub extern "C" fn sample_at(t: usize,a: i32,b: usize,s: usize)->f64 {
    sample(t, a as _, b, s)
}
END
rustc --edition=2024 --target wasm32-unknown-unknown --crate-type cdylib -C opt-level=s -C panic=abort -C strip=symbols build/model.rs -o docs/model.wasm
chmod 644 docs/model.wasm
