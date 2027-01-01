## Prepare the archive

For static hosting, ZIP the files you want to publish, including index.html. For a supported React/Vite source project, retain package.json, its matching lockfile, source files and build configuration.

Exclude dependencies, source-control history, private keys, environment files and unrelated large media. Do not include node_modules or .git.

Example, using PowerShell on Windows to package a prebuilt static directory:

~~~powershell
Compress-Archive -Path .\dist\* -DestinationPath .\site.zip
~~~

Or on a system with zip:

~~~sh
cd dist
zip -r ../site.zip .
~~~

## Upload and configure

1. Select Deploy in the dashboard, then Upload ZIP.
2. Select your archive. The wizard displays the current permitted size.
3. Review the detected type. Choose the static type for prebuilt output.
4. Confirm the project name and start the deployment.

## Update an existing project

Open the project and use Upload files to create a new deployment for that project. This is a new release, not an overwrite of the active release while an unsuccessful build is running.

## ZIP limits and errors

The server enforces the upload cap. The current beta cap was raised to 50 MB, but the wizard and server response are authoritative. If a ZIP is rejected, review the message and build logs, reduce unnecessary files and confirm its project type. See [Troubleshooting](/reference/troubleshoot/).
