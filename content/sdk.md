## Choose your SDK

| SDK | Requirements | Supported operations |
| --- | --- | --- |
| [JavaScript SDK v0.1.0](https://github.com/genzcloud-dev/genzcloud-sdk-js) | Node.js 22.12+; Node 24 recommended | Read and approved deployment writes |
| [Python SDK v0.1.0](https://github.com/genzcloud-dev/genzcloud-sdk-python) | Python 3.10+ | Read-only |

Both are preview packages available from their GitHub source archives, not published to npm or PyPI. The hosted Developer Beta supports approved static and eligible React/Vite deployments only.

## JavaScript

Install from GitHub in a Node.js project:

~~~sh
npm install https://github.com/genzcloud-dev/genzcloud-sdk-js/archive/refs/heads/main.tar.gz
~~~

Save as health.mjs and run node health.mjs:

~~~js
import { GenzcloudClient } from '@genzcloud-dev/sdk-js';
const cloud = new GenzcloudClient();
console.log(await cloud.health());
~~~

The public health endpoint needs no token. The JavaScript client also offers createProject, listProjects, deployZip, deployGitHub, getDeployment, getDeploymentLogs and waitForDeployment. Review the [SDK usage and methods](https://github.com/genzcloud-dev/genzcloud-sdk-js) before performing a write: approval and project access are required. Never copy a bearer into frontend code.

## Python

~~~sh
python -m pip install https://github.com/genzcloud-dev/genzcloud-sdk-python/archive/refs/heads/main.zip
~~~

~~~python
from genzcloud import GenzcloudClient

cloud = GenzcloudClient()
print(cloud.health())
~~~

The Python client offers health, get_current_user, get_project_defaults, list_projects, list_deployments, get_deployment and get_deployment_logs. It is read-only and does not deploy websites. Source and installation requirements are in the [Python SDK repository](https://github.com/genzcloud-dev/genzcloud-sdk-python).

## Authenticated access

Public health is available without a credential. Authenticated operations require an existing authorized, supported scoped GENZCLOUD session; the official CLI device flow requires sign-in and direct human approval. Sessions expire in up to 12 hours. Neither SDK implements hosted login, token extraction or credential refresh. There is no documented persistent CI token issuance or export flow; do not extract CLI caches or browser cookies. If you lack an authorized SDK credential, use the CLI for signed-in operations.

Never log, commit or hardcode tokens. Use a legitimate secret provider if you already have an authorized token. Respect project access, rate limits, approval and current quotas.

## Related references

- [CLI authentication](/cli/authenticate/)
- [REST API](/reference/api/)
- [OpenAPI specification and offline explorer](https://github.com/genzcloud-dev/genzcloud-api-spec)
- [Error reference](/errors/)
