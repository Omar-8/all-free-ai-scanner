# Tesseract.js (in-browser OCR)

Self-hosted so that reading text never contacts another server:

- `tesseract.min.js`, `worker.min.js`: tesseract.js 7.0.0 (Apache-2.0, see `LICENSE`)
- `core/`: tesseract.js-core 7.0.0 LSTM builds: plain, SIMD and relaxed SIMD; tesseract.js picks one per
  browser (Apache-2.0, see `core/LICENSE`)
- `lang/eng.traineddata.gz`: English `4.0.0_best_int` model from `@tesseract.js-data/eng` 1.0.0
  (tessdata, Apache-2.0)

`ocr.js` loads them lazily the first time text is recognized. More languages: add
`<code>.traineddata.gz` files to `lang/` and pass the codes in `ocr.js`.
