// In-browser OCR with the self-hosted Tesseract.js in this folder. Loaded on
// first use. window.ocrRecognize(blob, languages) ("eng", "ara+eng", …; the
// models are in lang/) resolves to a JSON string:
// {"text": "...", "width": W, "height": H, "lines": [{"text", "x0", "y0", "x1", "y1"}]}
(() => {
  const base = new URL('tesseract/', document.baseURI).href;
  // One worker for the languages last asked for (a change makes a new one).
  let workerPromise = null;
  let workerLanguages = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Could not load ' + src));
      document.head.appendChild(s);
    });
  }

  function worker(languages) {
    if (workerPromise && workerLanguages !== languages) {
      const old = workerPromise;
      workerPromise = null;
      old.then((w) => w.terminate()).catch(() => {});
    }
    if (!workerPromise) {
      workerLanguages = languages;
      workerPromise = (async () => {
        if (!window.Tesseract) await loadScript(base + 'tesseract.min.js');
        return window.Tesseract.createWorker(languages.split('+'), 1, {
          workerPath: base + 'worker.min.js',
          corePath: base + 'core',
          langPath: base + 'lang',
          gzip: true,
        });
      })().catch((e) => {
        workerPromise = null;
        throw e;
      });
    }
    return workerPromise;
  }

  window.ocrRecognize = async function (blob, languages) {
    const w = await worker(languages || 'eng');
    const bitmap = await createImageBitmap(blob);
    const size = { width: bitmap.width, height: bitmap.height };
    bitmap.close();
    const { data } = await w.recognize(blob, {}, { text: true, blocks: true });
    const lines = [];
    for (const b of data.blocks || []) {
      for (const p of b.paragraphs || []) {
        for (const l of p.lines || []) {
          const text = (l.text || '').trim();
          if (text) lines.push({ text, x0: l.bbox.x0, y0: l.bbox.y0, x1: l.bbox.x1, y1: l.bbox.y1 });
        }
      }
    }
    return JSON.stringify({ text: data.text || '', width: size.width, height: size.height, lines });
  };
})();
