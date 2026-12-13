# ect-bin dependency stubs

`ect-bin` (the Efficient-Compression-Tool binary used to build the final zip)
depends on `bin-wrapper`, `bin-build` and `logalot`. Those packages are
unmaintained and pull in a long chain of vulnerable transitive dependencies
(`decompress`, `download`, `got`, `cross-spawn@5`, `meow`, ...), several of
which have no patched release.

`ect-bin` only needs them to locate its binary and to log at install time, so
`package.json` replaces them with the minimal local packages in this folder.
Each stub is declared as a `file:` devDependency and forced onto `ect-bin`
through `overrides` (`"bin-wrapper": "$bin-wrapper"`, etc.). Both entries are
needed: a `file:` path written directly in `overrides` is not resolved
consistently by npm.

| Stub          | What it does                                                             |
| ------------- | ------------------------------------------------------------------------ |
| `bin-wrapper` | Resolves the ECT binary that ships inside the `ect-bin` npm tarball (`vendor/<platform>/`). Nothing is downloaded. |
| `bin-build`   | Always rejects: building ECT from source is not supported.               |
| `logalot`     | Logs to the console.                                                     |

If `ect-bin` is ever upgraded or replaced, check whether these stubs and the
matching `overrides` entries are still needed.
