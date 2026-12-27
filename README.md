# Translator

Translate speech in meetings in real-time.

Translator is a Windows 11 app that will show live translated captions for any
meeting app, using free models that run on your own PC. It is at an early stage:
the window opens, but captions are not built yet.

- [Set up your PC](docs/setup.md)
- [Roadmap](docs/roadmap.md)
- [Decisions and why we made them](docs/decisions.md)

## Where things are

| Folder              | What it holds                                         |
| ------------------- | ----------------------------------------------------- |
| `src`               | The window you see, in TypeScript and React           |
| `src-tauri/src`     | The core of the app, in Rust                          |
| `src-tauri`         | App settings, permissions, icons and installer set-up |
| `.github/workflows` | Automatic checks, installer builds and releases       |
| `docs`              | Guides, roadmap and decisions                         |
