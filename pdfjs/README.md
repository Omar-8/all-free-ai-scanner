# pdf.js 6.2.108

`pdf.min.mjs` and `pdf.worker.min.mjs` from `pdfjs-dist@6.2.108` (Apache-2.0, see `LICENSE`), the
version the `printing` package expects. Self-hosted so opening PDFs never contacts another server:
`index.html` sets `window.dartPdfJsBaseUrl` to this folder, which `printing` uses instead of its CDN.
