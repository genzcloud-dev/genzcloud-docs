## Default domain

A new project receives a default domain from GENZCLOUD. The dashboard shows the assigned hostname; use that displayed link instead of constructing one manually.

## Custom domain

Open the project's Domains area and follow the instructions provided for your own domain. Only configure a domain you control.

The domain API uses verification records. A verification TXT record can have the form:

~~~text
Name: _genzcloud.example.com
Value: genzcloud-verify=<verification-token>
~~~

Replace the example with the exact record the dashboard supplies. Do not copy placeholder values. Follow the displayed DNS target and certificate status.

## Check verification

DNS records can take time to propagate. Wait for verification and SSL to become active. If you use Cloudflare or another DNS provider, make changes only according to your domain's specified setup.

If your site still does not load, review the project status and [system status](https://genzcloud.site/status).
