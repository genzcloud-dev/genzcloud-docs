## Read the error first

Check the deployment detail and logs for the actual message. API failures may include an error object with code and message. Codes and wording can change during Developer Beta; the server response is authoritative. Record the time, project ID and deployment ID for support without including secrets.

## Deployment errors

| Message or symptom | What to do |
| --- | --- |
| Deployment requires an approved beta developer | Verify the signed-in account, current developer approval and permission to deploy. If approval is correct but the error persists, contact support. |
| Deployment superseded or project inactive | Check the current deployment and project state. A newer release can supersede an earlier one. Do not repeatedly submit competing deploys. |
| Static beta requires a nonempty index.html | Ensure the ZIP contains a nonempty index.html at the root or in dist, build, out or public. For React/Vite, build locally first or select the supported source type. |
| Upload size rejected | Consult the wizard or current API upload limit; exclude node_modules, .git, caches and unnecessary assets. |
| Build failed | Run the supported build locally, verify the lockfile and output, then inspect logs before retrying. |
| Live release but preview blank | Open the live URL directly and inspect the browser and asset paths. |

See [ZIP deployments](/deploy/zip/) and [Troubleshooting](/reference/troubleshoot/).

## API and sign-in responses

| HTTP status | Meaning and next step |
| --- | --- |
| 401 | Session missing, invalid or expired. Sign in through the official flow. |
| 403 | Permission denied. Check project ownership, account approval and session scope. |
| 413 | Request too large. Check the server's limit and reduce the archive. |
| 429 | Rate limited. Wait for the allowed retry window; honor Retry-After if supplied. |
| 500 | Server error. Check system status and report persistent failures with the request ID if provided. |

A queued deployment is not proof that the site is live. A CLI wait timeout does not cancel the deployment. Inspect its status before trying again.

## CLI module not found

If npm installed a broken GitHub checkout, remove the package and reinstall from the official archive:

~~~sh
npm uninstall -g @genzcloud-dev/cli
npm install -g https://github.com/genzcloud-dev/genzcloud-cli/archive/refs/heads/main.tar.gz
genzcloud --version
~~~

See [CLI installation](/cli/install/) for platform requirements.

## Request support

Check [system status](https://genzcloud.site/status) first. For an account or deployment problem, sign in at [GENZCLOUD](https://genzcloud.site/) and use official support. Provide a redacted error, request ID if present, deployment ID and time. Never post tokens, cookies, .env contents or private customer data in public GitHub issues.
