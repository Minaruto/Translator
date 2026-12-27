# Decisions

Each entry says what we chose, why, and what it costs us. Add new entries at the
end. If a decision changes, add a new entry that says so.

## 1. Tauri 2 with Rust and React

The app has to share a laptop with a meeting and a speech model, so it should
use little memory itself. Tauri uses the browser engine already in Windows 11,
and Electron ships its own.

**Cost:** two languages to learn, Rust for the core and TypeScript for the window.

## 2. The window can do almost nothing by itself

The window may call only the Rust functions listed in
`src-tauri/capabilities/main.json`, and it cannot load pages or scripts from the
internet. A fault in the window then has little to reach.

**Cost:** each new function must be added to `build.rs` and to that list.

## 3. Install for one user, without admin rights

Office laptops often have no admin access.

**Cost:** each person who shares a PC installs their own copy.

## 4. Checks run on Windows before anything is merged

Every pull request is formatted, linted, tested and built into an installer. The
Rust checks run on Windows because that is where the app runs.

**Cost:** Windows checks take longer than Linux ones.

## 5. Fixed versions for everything we depend on

Lock files fix the exact library versions, and GitHub Actions are fixed to exact
commits. A library cannot change underneath us, and Dependabot proposes updates
every week for review.

**Cost:** a few update pull requests to look at.

## 6. Releases stay drafts until a person publishes them

A version tag builds the installer and prepares a draft release. The installer
is not signed yet, so Windows may show a warning.
