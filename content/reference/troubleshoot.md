## Upload failed

Check the ZIP cap shown in the upload modal and make sure the project kind matches its contents. Remove dependency directories, generated caches and large unneeded assets. If the upload succeeds but the build fails, inspect deployment logs.

## Build failed

Run the same supported frontend build locally, check the lockfile and dependency installation, and confirm the desired output directory contains index.html.

## Site marked Live but preview is blank

Open the actual deployment URL first. Inspect the browser message, check the release status and verify asset paths and project routing. A failed embedded preview does not always mean the deployment itself failed.

## GitHub import fails

Confirm that the repository and branch are accessible to your connected account. Reconnect GitHub if necessary. Verify the archive is within server limits.

## CLI module not found

Uninstall the broken scoped package and install from the GitHub tarball as described in [CLI installation](/cli/install/).

## 401, 403 or 429

Sign in again if your session has expired. A 403 may reflect approval, project access or a CLI session scope. A 429 means you should wait before retrying; do not attempt to bypass security rules.

## Still blocked?

Check [GENZCLOUD status](https://genzcloud.site/status). Use official support and include the time of failure and deployment ID. Never attach .env files or tokens.
