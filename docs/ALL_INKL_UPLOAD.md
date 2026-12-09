# Abuja on ALL-INKL

Build the hosting ZIP with `npm ci` and `npm run package:hosting`. The archive is written to `.local-checks/abuja-all-inkl.zip` and contains the built pages, compiled assets, public metadata and agent discovery files.

In WebFTP, open `/abuja.ch/`, upload the ZIP and select **Unpack archives after uploading**. Confirm that `index.html`, `en.html` and `assets/` appear directly in that folder. This directory is the web root for `abuja.ch`. Include the archive’s hidden `.htaccess` and `.well-known/` entries.

The contact form submits to `php/contact.php`. The release ZIP includes the handler and excludes `php/config.php`. The default recipient is `tanja@abuja.ch` and the default sender is `info@abuja.ch`. Hosting environment overrides are `CONTACT_EMAIL` and `MAIL_FROM`. Verify that no existing server-side configuration overrides the intended addresses. After deploying, send a labelled enquiry and verify it in Tanja’s inbox.

Before overwriting public files, confirm HTTPS for abuja.ch and www.abuja.ch, back up the current document root and check the archive on a protected staging host. See the [release checklist](seo/15-owner-configuration-checklist.md). The packaged Apache rules enforce the HTTPS canonical URL for both hosts.

## Agent discovery verification

- Open the German and English pages as HTML. Request both again with `Accept: text/markdown` and check for `Content-Type: text/markdown`, `Vary: Accept` and the discovery `Link` header.
- Send `GET /.well-known/search?q=WordPress` and check the Markdown content type and relevant excerpts. HTML pages advertise the endpoint in `agent:*` meta tags, and Markdown pages advertise it in front matter. The ZIP builds the search index from the public, indexable German and English pages.
- Check `/robots.txt`, `/llms.txt`, `/index.md`, `/en.md`, `/.well-known/api-catalog`, `/.well-known/ard.json` and `/.well-known/agent-skills/index.json`.
- Connect an MCP client to `https://abuja.ch/mcp.php` over Streamable HTTP and run `read_abuja_studio`. This public endpoint requires the site’s PHP handler and reads only the packaged German or English Markdown overview.
- After deployment, scan `https://abuja.ch/` using the default checks at [Is Your Site Agent-Ready?](https://isitagentready.com/?url=abuja.ch). The ZIP supplies the website changes. DNS-AID is configured in the authoritative DNS zone.

The package builds a Markdown version of every indexable SEO page from the same content used for HTML. Update the two homepage overviews in `hosting/` when their services, projects or contact details change.

### DNS-AID

Cloudflare checks for a DNSSEC-validated ServiceMode SVCB or HTTPS record. The record belongs in the authoritative DNS zone and points to the ARD manifest served at `https://abuja.ch/.well-known/ard.json`. The current nameservers are `ns5.kasserver.com` and `ns6.kasserver.com`. Confirm with ALL-INKL that the zone supports SVCB and DNSSEC signing, and confirm where the registrar accepts the signing provider’s DS record. [Cloudflare scan criteria](https://isitagentready.com/llms-full.txt)

The index record has owner `_index._agents.abuja.ch.`, type `SVCB`, priority `1`, target `abuja.ch.`, and parameters `alpn="h2" port=443`. Configure the `well-known` parameter as `ard.json` with the provider’s supported parameter mapping. [DNS-AID specification draft](https://datatracker.ietf.org/doc/draft-mozleywilliams-dawn-dnsaid/)

After the signed record and its DS are published, verify `dig @1.1.1.1 +dnssec -t TYPE64 _index._agents.abuja.ch`. Numeric type 64 also works with older versions of `dig`. The response must contain the SVCB record and the authenticated-data (`ad`) flag. To check the same result over HTTPS, look for `AD: true` and an answer of type `64` in [Cloudflare DNS over HTTPS](https://cloudflare-dns.com/dns-query?name=_index._agents.abuja.ch&type=64&do=1&ct=application/dns-json). Then rerun the default Cloudflare scan.
