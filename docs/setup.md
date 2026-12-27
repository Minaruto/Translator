# Set up your PC

These steps set up a Windows 11 laptop so you can read the code in VS Code and
build and run the app yourself. Allow about an hour, mostly for downloads, and
about 15 GB of free space.

## 1. Install the tools

Open **Command Prompt** from the Start menu and run these one at a time. If
Windows asks for permission, that step needs an administrator.

| Tool                              | Command                                     | Admin rights  |
| --------------------------------- | ------------------------------------------- | ------------- |
| VS Code, the editor               | `winget install Microsoft.VisualStudioCode` | Not needed    |
| Rust, for the core of the app     | `winget install Rustlang.Rustup`            | Not needed    |
| Git, which tracks changes         | `winget install Git.Git`                    | Usually asked |
| Node.js, for the window           | `winget install OpenJS.NodeJS.LTS`          | Usually asked |
| Microsoft C++ tools, used by Rust | See below                                   | Needed        |

```bat
winget install Microsoft.VisualStudio.2022.BuildTools --override "--wait --passive --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
```

Microsoft's C++ tools are free for individuals and open source work. A company
may need its own Visual Studio licence.

Close Command Prompt when everything is installed, so the next window finds the
new tools.

## 2. Get the project

Open Command Prompt again and run:

```bat
mkdir "%USERPROFILE%\Projects"
cd /d "%USERPROFILE%\Projects"
git clone https://github.com/Minaruto/Translator.git
cd Translator
npm ci
code .
```

The last command opens the project in VS Code. Choose **Yes, I trust the
authors**, then **Install** when VS Code offers the recommended extensions.

Keep the folder out of OneDrive, because syncing slows the builds down.

## 3. Run the app

In VS Code, press **Ctrl+Shift+B** and choose **Run the app**. The first run
compiles everything, so it takes several minutes. Later runs are much quicker.

While it is running, the app updates by itself when the code changes. Close the
app window to stop it.

## 4. Put the app in your Start menu

In VS Code, choose **Terminal > Run Task > Build the installer**. Then open
`src-tauri\target\release\bundle\nsis` and run the file ending in `-setup.exe`.
You can now start Translator like any other app. Repeat this step when you want
a newer version there.

## Get the latest changes

```bat
git pull
npm ci
```

## If something is blocked

- **"Application Control policy has blocked this file"** means Smart App Control
  or a company rule is stopping newly built programs. On a company laptop, ask IT.
- **"running scripts is disabled on this system"** means you are in PowerShell.
  Use Command Prompt.

## Check your changes

These are the same checks GitHub runs on every pull request:

```bat
npm run check
cd src-tauri
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo test
```

## Use a build from GitHub

Every pull request also produces an installer. Open the pull request, choose
**Checks**, then **CI**, then **Summary**, and download
**translator-windows-installer**. GitHub keeps each build for 14 days. Windows
may warn you, because the installer is not signed yet.

## Make a release

1. Set the same new version in `package.json` and `src-tauri/Cargo.toml`, and
   merge that change.
2. Tag it, for example `git tag v0.2.0`, and push the tag with
   `git push origin v0.2.0`.
3. GitHub builds the installer and prepares a draft under **Releases**. Nothing
   is public until you press **Publish release**.
