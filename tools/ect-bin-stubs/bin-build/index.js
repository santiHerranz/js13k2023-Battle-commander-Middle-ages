'use strict';
// Minimal stand-in for `bin-build`. ect-bin only calls it as a fallback, to
// compile ECT from source when the prebuilt binary does not run. That needs
// archive extraction (the vulnerable `decompress` chain), so it is not supported.
const unsupported = () => Promise.reject(new Error(
  'Building ECT from source is disabled (see tools/ect-bin-stubs/README.md). ' +
  'Install Efficient-Compression-Tool manually for this platform.'
));

module.exports = { file: unsupported, url: unsupported, directory: unsupported };
