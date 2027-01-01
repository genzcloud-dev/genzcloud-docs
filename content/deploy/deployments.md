## Deployment lifecycle

| Status | Meaning |
| --- | --- |
| queued | Waiting for a worker |
| building | Validation, install, build or packaging |
| deploying | Publishing the release |
| live | Release published |
| failed | Release did not complete |
| canceled | Deployment was canceled |
| rolled_back | Release history records a rollback |

## Inspect logs

Open a deployment from the project's Deployments tab, then view its logs. Check the earliest failed step and the error before attempting a new deployment.

The pipeline records validation, detection, installation, build, package, publish, proxy, SSL, DNS and monitoring steps as applicable to the deployment type.

## Roll back

If a previous successful release is retained and the dashboard offers rollback, select that release and confirm. The platform re-points the live site to the valid artifact.

Artifact retention is limited and can change; do not rely on old deployments as backups. Maintain your own source repository and release archives.

## Verify before you move on

Open the site's live URL. Check important pages and assets. If the preview fails, try opening the actual URL and review the deployment details rather than assuming the build failed.
