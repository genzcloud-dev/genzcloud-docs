## Requirements

Install Node.js 22.12 or later (Node.js 24 is recommended) and npm from the [official Node.js downloads](https://nodejs.org/en/download). GENZCLOUD CLI v0.2.1 supports Windows, Linux (including Kali Linux), and macOS (Intel and Apple silicon).

## Install from GitHub

The official CLI is currently distributed from [genzcloud-dev/genzcloud-cli](https://github.com/genzcloud-dev/genzcloud-cli), not the public npm registry. The source archive works across all supported operating systems.

~~~sh
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
genzcloud --help
genzcloud health
~~~

The archive installation avoids a known Windows npm Git checkout junction issue.

## Kali Linux / Debian / Ubuntu

Open a terminal. Install a compatible Node.js version using a trusted Node version manager or the official download; check your distribution's Node.js version before installing the CLI.

~~~bash
node --version
npm --version
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
genzcloud health
genzcloud login
~~~

If npm reports EACCES, use a user-owned npm prefix or a Node version manager. Do not run the CLI as root. On a graphical Kali desktop, install the optional xdg-utils package if xdg-open is unavailable. Headless SSH, Kali, or WSL users can sign in manually:

~~~bash
genzcloud login --no-browser
~~~

Open the displayed official HTTPS verification URL in a browser and authorize the displayed device code. WSL uses wslview when available.

## macOS (Intel / Apple silicon)

Install Node.js 22.12+ from nodejs.org or your preferred trusted package manager, then run these commands in Terminal:

~~~bash
node --version
npm --version
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
genzcloud health
genzcloud login
~~~

The CLI opens your browser through the native macOS open command. For a headless terminal, use genzcloud login --no-browser. The CLI is JavaScript; no Rosetta emulation or platform-specific binary is required.

## Windows

Use PowerShell or Command Prompt with Node.js 22.12+ and npm installed. Run the same archive installation commands above, then genzcloud login.

## Windows module error

If a GitHub shorthand install leaves an invalid module directory, uninstall the scoped package and reinstall from the source archive:

~~~sh
npm uninstall -g @genzcloud-dev/cli
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
~~~

## Next

Read [Authenticate](/cli/authenticate/) for session handling and the [command reference](/cli/commands/) for deployment commands.
