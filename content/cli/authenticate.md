## Browser device login

> **CLI v0.2 preview:** Browser device login is enabled on hosted GENZCLOUD Developer Beta; it works only when enabled on other GENZCLOUD servers. Install the current CLI release and check the command help. If the server has not enabled the feature, do not attempt to bypass it.

~~~sh
genzcloud login
genzcloud whoami
genzcloud logout
~~~

With browser device login, the CLI displays a short code and opens the official verification page. Sign in normally using your existing account, including any required verification or 2FA. Enter the code displayed in your own terminal and explicitly approve the session.

Device codes expire after 10 minutes. Scoped CLI sessions last up to 12 hours and are limited to project and deployment operations. Do not enter a code someone else sends you.

## Headless terminals

Use --no-browser to open the official verification link yourself on another trusted browser. Never paste tokens into an untrusted website.

## Authorized bearer token

Hosted GENZCLOUD accepts scoped CLI-issued credentials through its public proxy, not ordinary browser bearer tokens. If your environment already has an authorized GENZCLOUD CLI/API bearer session, the CLI supports the GENZCLOUD_TOKEN environment variable or genzcloud login --token-stdin. Store CI credentials in the CI secret manager; never commit or pass a token in a command-line argument.

A GitHub PAT is not a GENZCLOUD bearer token.

## Sign out

Run genzcloud logout to revoke and clear your saved session. If you supplied a token via an environment variable, also remove it from the current environment.
