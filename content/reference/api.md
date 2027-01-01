## Base URL

Use the official API at [https://genzcloud.site/api/health](https://genzcloud.site/api/health). All routes below include the /api prefix.

~~~sh
curl https://genzcloud.site/api/health
~~~

The health route returns a JSON object with ok, version and mode fields when available.

## Authentication

Authenticated endpoints require a valid API session. Use an authorized scoped CLI-issued token in the Authorization header on supported CLI endpoints. Non-GET hosted machine requests must include the official API origin; the CLI supplies it automatically. Ordinary browser bearer tokens are not accepted by the hosted public proxy. The dashboard additionally uses an HTTP-only session cookie; do not extract or reuse browser cookies.

## Project and deployment endpoints

| Method | Endpoint |
| --- | --- |
| GET | /api/auth/me |
| GET | /api/projects/defaults |
| GET | /api/projects |
| POST | /api/projects |
| GET | /api/projects/:id/deployments |
| POST | /api/projects/:id/deployments/upload |
| POST | /api/projects/:id/deployments/github |
| GET | /api/projects/:id/deployments/:depId |
| GET | /api/projects/:id/deployments/:depId/logs |

Use multipart form data with file for ZIP uploads. The GitHub deployment endpoint expects repo and branch. The CLI reads deployment detail for logs; the separate log-stream endpoint is for the dashboard and may not accept a scoped CLI session.

## Responses and errors

Resource lists commonly contain data, total, page and pageSize. Typical API errors return an error object with code and message.

| Status | Meaning |
| --- | --- |
| 401 | Missing or invalid session |
| 403 | Not permitted |
| 413 | Upload too large |
| 429 | Rate limit reached |
| 500 | Server error |

Treat server responses as authoritative. Use respectful retries and never circumvent rate limits.
