## Requirements

Install Node.js 22.12 or later (Node.js 24 is recommended) and npm.

## Install from GitHub

The official CLI is currently distributed from [genzcloud-dev/genzcloud-cli](https://github.com/genzcloud-dev/genzcloud-cli), not the public npm registry.

~~~sh
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
genzcloud --help
genzcloud health
~~~

The archive installation avoids a known Windows npm Git checkout junction issue.

## Windows module error

If a GitHub shorthand install leaves an invalid module directory, uninstall the scoped package and reinstall from the source archive:

~~~sh
npm uninstall -g @genzcloud-dev/cli
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
~~~

## Next

Read [Authenticate](/cli/authenticate/) for session handling and the [command reference](/cli/commands/) for deployment commands.
