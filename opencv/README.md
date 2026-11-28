# OpenCV.js 4.12.0

`opencv.js` is the official OpenCV 4.12.0 JavaScript/WebAssembly build as
redistributed by the npm package `@techstark/opencv-js@4.12.0-release.1`
(Apache-2.0, see `LICENSE`; OpenCV itself is Apache-2.0 since 4.5).

It is the same OpenCV version that `opencv_dart` bundles on mobile, so the scan
pipeline gives the same results on every platform. It is loaded lazily by
`loader.js` the first time a photo is processed, not at app start.
