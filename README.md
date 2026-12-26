# Concept Translator

Concept Translator is an offline-first Tauri v2 app shell for plain-language concept learning. The current lane includes the responsive navigation shell, an original brand mark, and platform asset scaffolding.

## Brand and platform assets

`assets/brand/concept-translator.svg` is the original vector master. Regenerate Tauri and web raster variants with `npm run icons:generate` (Python 3 with Pillow is required). The generator writes PNG sizes for desktop, Android and iOS, plus Windows ICO and macOS ICNS containers. Web favicon, touch icon, and PWA manifest are in `public/`.

Apple permission purpose strings are in `src-tauri/Info.plist`; sandbox network and device entitlements are in `src-tauri/Entitlements.plist`. Android camera, microphone, and network declarations are in `src-tauri/gen/android/app/src/main/AndroidManifest.xml`. Camera and microphone access should only be requested when the corresponding user-selected feature is implemented.

## Checks

- `npm test` runs the Vitest unit and integration suite, including the shell E2E journey.
- `npm run build` type-checks and builds the standalone web app.
- `npm run audit:security` checks the current source for unsafe DOM assignment, eval, embedded credentials, the Tauri runtime guard, and strict CSP directives.
- `cargo test --manifest-path src-tauri/Cargo.toml` runs the Rust test suite.

See [docs/release-verification.md](docs/release-verification.md) for lane verification and remaining release gates.
