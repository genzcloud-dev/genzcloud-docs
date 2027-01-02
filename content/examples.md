## Choose a starter

| Template | Stack | Deployment type |
| --- | --- | --- |
| [Static starter](https://github.com/genzcloud-dev/genzcloud-templates/tree/main/templates/static-starter) | HTML, CSS, JavaScript | Static site |
| [React/Vite starter](https://github.com/genzcloud-dev/genzcloud-templates/tree/main/templates/react-vite-starter) | React and Vite | Eligible React/Vite source or static output |
| [Portfolio starter](https://github.com/genzcloud-dev/genzcloud-templates/tree/main/templates/portfolio-starter) | HTML, CSS, JavaScript | Static site |

Each template can be copied into its own repository. Use the [templates repository](https://github.com/genzcloud-dev/genzcloud-templates) for installation and verification instructions.

## Static ZIP example

Clone the real template collection and enter the static starter folder:

~~~sh
git clone https://github.com/genzcloud-dev/genzcloud-templates.git
cd genzcloud-templates/templates/static-starter
~~~

Open index.html locally, personalize the content, then package the folder contents. On Linux or macOS:

~~~sh
zip -r ../my-site.zip index.html styles.css script.js
~~~

Check the filenames in the template before packaging. An alternative is to select its public website files in your file manager and create a ZIP outside the template folder. Keep index.html at the root.

Sign in with an approved account and follow [Deploy from ZIP](/deploy/zip/).

## React and Vite example

In the cloned templates collection, enter templates/react-vite-starter. Use Node.js 22.12 or newer:

~~~sh
npm ci
npm run dev
npm run build
~~~

Stop the development server before running the production build in the same terminal, or use another terminal. Archive the contents of dist and deploy as a static site, or prepare the supported source archive as described in [Supported frameworks](/deploy/frameworks/).

## GitHub deployment example

1. Create a repository containing one template's contents at its root.
2. Commit only the necessary frontend source and lockfiles.
3. Connect the repository through GENZCLOUD and select the authorized branch.
4. Review the detected framework and deploy.
5. Verify the release URL and inspect the logs.

Use [Deploy from GitHub](/deploy/github/) for the full workflow.

## More examples

The [GENZCLOUD Examples repository](https://github.com/genzcloud-dev/genzcloud-examples) includes a reproducible ZIP packaging script, an authorized GitHub redeployment walkthrough, and read-only public API examples.

Use [CLI installation](/cli/install/) to work from Windows, Linux (including Kali) or macOS. Example commands do not run deployments automatically. Never include private keys, credentials, .env files, node_modules or .git in a deployment archive.
