'use strict';
// Minimal stand-in for `bin-wrapper`, covering only the API that ect-bin uses:
//   new BinWrapper().src(url, os).dest(dir).use(name)   then   .path() / .run() / .dest()
//
// The real bin-wrapper downloads the binary from the `src` URL at install time.
// This stub never touches the network: ect-bin's npm tarball already ships the
// binaries under vendor/<platform>/, and the tail of each `src` URL says where.
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');

module.exports = class BinWrapper {
  constructor() {
    this._vendored = {};
  }

  src(url, os) {
    if (url === undefined) return this._vendored;
    // ".../vendor/win32/ect.exe" -> "win32/ect.exe"
    const match = /\/vendor\/(.+)$/.exec(url);
    if (match && os) this._vendored[os] = match[1];
    return this;
  }

  dest(dir) {
    if (dir === undefined) return this._dest;
    this._dest = dir;
    return this;
  }

  use(name) {
    if (name === undefined) return this._use;
    this._use = name;
    return this;
  }

  path() {
    const vendored = this._vendored[process.platform];
    const file = path.join(this._dest, vendored || this._use);
    if (process.platform !== 'win32') {
      // The tarball does not keep the executable bit on every platform.
      try { fs.chmodSync(file, 0o755); } catch (_) { /* reported by run() */ }
    }
    return file;
  }

  run(args = ['--version']) {
    return new Promise((resolve, reject) => {
      const file = this.path();
      if (!fs.existsSync(file)) {
        reject(new Error(`No vendored binary for platform "${process.platform}" (expected ${file})`));
        return;
      }
      execFile(file, args, error => (error ? reject(error) : resolve()));
    });
  }
};
