# zxing-wasm 3.1.6 (barcode reader)

`index.js` (IIFE reader build) and `zxing_reader.wasm` from `zxing-wasm@3.1.6` (MIT, see `LICENSE`), the version
`mobile_scanner` pins. `loader.js` loads it under mobile_scanner's script id, so live scanning on the web uses this
copy instead of jsDelivr, and points the WASM lookup here. Upgrade together with mobile_scanner.
