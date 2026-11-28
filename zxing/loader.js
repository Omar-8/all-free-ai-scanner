// Self-hosted barcode reader (zxing-wasm 3.1.6, MIT): the version
// mobile_scanner pins. Loading it under mobile_scanner's own script id makes
// the scanner use this copy instead of jsDelivr, and locateFile keeps the
// WASM binary local too. window.loadZXing() resolves once ready;
// window.zxingRead(blob) returns JSON [{format, text}] for a photo.
(() => {
  const base = new URL('zxing/', document.baseURI).href;
  let ready = null;

  window.loadZXing = function () {
    if (ready) return ready;
    ready = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.id = 'mobile-scanner-zxing-wasm';
      s.src = base + 'index.js';
      s.onload = () => {
        window.ZXingWASM.prepareZXingModule({
          overrides: {
            locateFile: (path, prefix) => (path.endsWith('.wasm') ? base + 'zxing_reader.wasm' : prefix + path),
          },
          fireImmediately: true,
        }).then(() => resolve(true), reject);
      };
      s.onerror = () => {
        ready = null;
        reject(new Error('Could not load the barcode reader'));
      };
      document.head.appendChild(s);
    });
    return ready;
  };

  window.zxingRead = async function (blob) {
    await window.loadZXing();
    const results = await window.ZXingWASM.readBarcodes(blob, { tryHarder: true, maxNumberOfSymbols: 8 });
    return JSON.stringify(results.filter((r) => r.isValid).map((r) => ({ format: r.format, text: r.text })));
  };
})();
