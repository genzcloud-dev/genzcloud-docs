## Before you start

- An approved GENZCLOUD Developer Beta account.
- A small website with an index.html file or an eligible React/Vite project.
- A ZIP file or a GitHub repository that you are authorized to deploy.

## Create your first project

Open [GENZCLOUD](https://genzcloud.site/) and sign in. In your dashboard, select Deploy. Choose Upload ZIP or Import from GitHub.

For a minimal static project, create a directory with the following file:

~~~html
<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Hello GENZCLOUD</title></head>
  <body><h1>My first deployment</h1></body>
</html>
~~~

Save it as index.html. Compress the files into a ZIP archive and select Static site when configuring your project.

## Wait for the release

Watch the deployment log. A release progresses from queued through building and deploying to live, or reports a failure with diagnostic logs.

## Open your website

Once the status is Live, open the URL assigned to your project. The dashboard shows the deployment URL and live preview. To publish another version, deploy again to the same project.

## Next steps

Follow the [ZIP guide](/deploy/zip/) for archive preparation or [GitHub guide](/deploy/github/) for repository imports. Read [deployment and rollback](/deploy/deployments/) before updating production sites.
