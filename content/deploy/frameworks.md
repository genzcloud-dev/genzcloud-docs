## Static sites

Publish a directory that contains index.html and the supporting CSS, JavaScript, fonts and images. Prebuilt output from a frontend framework may also be deployed as a static site.

## React and Vite

An eligible React/Vite source project should have a valid package.json, matching lockfile and a conventional Vite build. Verify the production build locally first:

~~~sh
npm ci
npm run build
~~~

If you want to deploy the resulting static output rather than source, archive the generated dist directory's **contents** and select Static site.

## Unsupported or planned

General custom build commands, backend Node.js/PHP runtimes, Docker application hosting and payments are not enabled for ordinary Developer Beta deployments. Kubernetes infrastructure work does not mean arbitrary container deployment is publicly available.

## Keep builds reproducible

Commit lockfiles, use supported runtime versions, avoid relying on private environment files in the ZIP, and do not place sensitive values in frontend bundles.

If the scanner selects a different type than expected, review the project settings before starting a deployment. See [ZIP uploads](/deploy/zip/).
