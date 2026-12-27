# Set up your PC

You can follow the project with only a browser. Install the tools only if you
want to run or change the code yourself.

## Try the latest build

1. Open the pull request on GitHub and choose the **Checks** tab.
2. Open **CI**, then **Summary**, and download **translator-windows-installer**.
   GitHub keeps each build for 14 days.
3. Unzip it and run the file ending in `-setup.exe`. It needs no admin rights.

Windows may warn you, because the installer is not signed yet. Only continue if
you downloaded it from this repository.

To remove the app, use **Settings > Apps > Installed apps**.

## Run the code yourself

Install these once. The C++ tools need an administrator.

1. [Git](https://git-scm.com/downloads/win)
2. [Node.js](https://nodejs.org), the LTS version
3. [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/),
   with **Desktop development with C++** ticked
4. [Rust](https://rustup.rs)

Then open PowerShell and run:

```powershell
git clone https://github.com/Minaruto/Translator.git
cd Translator
npm ci
npm run tauri dev
```

The first start compiles everything, so it takes several minutes. Later starts
are much quicker.

## Check your changes

These are the same checks GitHub runs on every pull request:

```powershell
npm run check
cd src-tauri
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## Make a release

1. Set the same new version in `package.json` and `src-tauri/Cargo.toml`, and
   merge that change.
2. Tag it, for example `git tag v0.2.0`, and push the tag with
   `git push origin v0.2.0`.
3. GitHub builds the installer and prepares a draft under **Releases**. Nothing
   is public until you press **Publish release**.
