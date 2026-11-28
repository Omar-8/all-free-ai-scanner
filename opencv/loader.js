// Loads OpenCV.js on first use. Returns a Promise that resolves to true once
// `window.cv` is fully initialised.
window.loadOpenCv = function () {
  if (window.__openCvReady) return window.__openCvReady;
  window.__openCvReady = new Promise(function (resolve, reject) {
    var script = document.createElement('script');
    script.src = 'opencv/opencv.js';
    script.async = true;
    script.onerror = function () {
      window.__openCvReady = undefined;
      reject(new Error('Could not load OpenCV.js'));
    };
    script.onload = function () {
      var cv = window.cv;
      var done = function (mod) {
        window.cv = mod;
        // Resolve with a plain value: the Emscripten module must not be
        // passed to resolve() (it may look like a thenable).
        resolve(true);
      };
      if (cv && typeof cv.then === 'function' && !cv.Mat) {
        cv.then(done, reject);
      } else if (cv && cv.Mat) {
        done(cv);
      } else if (cv) {
        cv.onRuntimeInitialized = function () { done(cv); };
      } else {
        reject(new Error('OpenCV.js did not define cv'));
      }
    };
    document.head.appendChild(script);
  });
  return window.__openCvReady;
};
