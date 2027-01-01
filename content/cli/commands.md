## Everyday commands

~~~sh
genzcloud --version
genzcloud --help
genzcloud health
genzcloud projects list
genzcloud projects list --json
~~~

## Create and deploy

~~~sh
genzcloud projects create --name my-site --kind react-vite
genzcloud deploy --project PROJECT_UUID --zip my-site.zip --wait
~~~

For a static archive, choose the supported static project kind. Replace PROJECT_UUID with the real ID shown by projects list.

## Deploy from GitHub

Connect GitHub in the dashboard first.

~~~sh
genzcloud deploy --project PROJECT_UUID --repo owner/repo --branch main --wait
~~~

For compatible local/self-hosted servers only (not the hosted Developer Beta):

~~~sh
genzcloud github import --repo owner/repo --branch main --kind react-vite --wait
~~~

## Inspect a release

~~~sh
genzcloud deployments list --project PROJECT_UUID
genzcloud status --project PROJECT_UUID --deployment DEPLOYMENT_UUID
genzcloud logs --project PROJECT_UUID --deployment DEPLOYMENT_UUID
~~~

Replace DEPLOYMENT_UUID with the ID shown in deployment history.

The --wait option waits up to 15 minutes. A failed terminal deployment returns a nonzero exit code. A timeout does not cancel the deployment.

## Local development

The CLI accepts --api-url http://localhost:3001 for a local server. Non-loopback origins require HTTPS; sessions are isolated by API origin. Do not change the URL to an untrusted service.
