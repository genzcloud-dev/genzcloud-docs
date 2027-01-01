## Protect your account

Use a unique password and enable two-factor authentication when supported. Google and GitHub sign-in follow the normal account verification flow.

Never send access tokens, app passwords, private keys or device login codes through public messages or source repositories.

## Deploy trusted files

Upload only files you are authorized to publish. Source archives are subject to platform validation and security controls. Validate dependencies and avoid committing secrets.

## Frontend environment values

Static and browser-based builds can expose configuration shipped to a user's browser. Do not use client-side environment values to store database passwords, server API secrets or private keys.

## API and CLI sessions

Use an authorized token only with official GENZCLOUD endpoints. The scoped CLI browser login preview restricts access to documented project and deployment operations.

## Report a problem

Use the official dashboard support interface. Include the project ID, deployment ID and a short explanation, but redact secrets and personal data. For outages, check [system status](https://genzcloud.site/status).
