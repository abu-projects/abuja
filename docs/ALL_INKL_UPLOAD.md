# Upload Marknate to ALL-INKL

GitHub Actions builds Marknate and deploys it to ALL-INKL over explicit FTPS on pushes to `3d`. The ZIP is available for manual uploads.

## Configure automatic deployment

1. In KAS, create a dedicated FTP user whose root is `/marknate/`, with Read, Write and List access. Point the Marknate test hostname at the same directory. The account hosts other sites, so never use its main FTP credentials for this workflow.
2. Add repository Actions secrets named `ALL_INKL_FTP_HOST`, `ALL_INKL_FTP_USER`, and `ALL_INKL_FTP_PASSWORD`. For the host, use the bare FTP server hostname shown in the KAS FTP client information. The workflow uses port 21 with explicit TLS and certificate verification.
3. Push to `3d` and check the **Deploy Marknate to ALL-INKL** workflow. It uploads assets before publishing both HTML files, then downloads the two pages and the PHP handler and compares them with the build. Files that exist only on the server are kept.
4. Open the test hostname to check static assets and the PHP endpoint. Set up the server-side mail configuration before testing a submission.

## Make the package

From the project directory run:

```sh
npm run package:hosting
```

This needs Node.js/npm and the `zip` command. It builds the current checked-out code with the normal relative asset base, copies the PHP form handler and SEO files, preserves stable metadata image URLs, and creates:

```text
.local-checks/marknate-all-inkl.zip
```

The ZIP contains `index.html` directly at its root, plus the English page, compiled assets, and `php/contact.php`. It excludes source files, Git history, Node modules, environment files, Cloudflare Worker code, and credentials. Node.js is needed for the build, not on the hosting account.

## Upload and test

1. In KAS, use a dedicated `marknate` document-root directory and a test hostname. The account already hosts another website: do not extract into the hosting account root or replace that site's files.
2. Select PHP 8.2 or newer for the test site. Upload the ZIP through the host's file manager and extract its contents into the dedicated directory. Confirm `index.html` is directly in that directory, rather than inside another `dist-local` folder. Remove the uploaded ZIP after extraction.
3. Test German/English navigation, images, responsive layout and contact-form validation. Submit an authorized test and verify arrival in the intended inbox; a successful local build does not prove delivery.
4. Copy `php/config.example.php` to `php/config.php` on the server and fill in the intended recipient, an authorized sender and `test_mode` as needed. Both deployment methods leave this file out of their uploads. Server-side environment variables `CONTACT_EMAIL`, `MAIL_FROM` and `CONTACT_TEST_MODE` override these settings. Optional `RECAPTCHA_SECRET_KEY` and `RECAPTCHA_HOSTNAME` enable server-verified reCAPTCHA. Keep secrets out of frontend HTML and Git. Without reCAPTCHA, validation, a honeypot and rate limiting still apply. Preserve existing mail DNS records during the test.
5. Set the production recipient only after test delivery succeeds. Configure the domain's DNS at its actual DNS provider, then enable HTTPS and repeat the form test on the public hostname. Do not change mail DNS records as part of the website pointing change.

The manual ZIP upload requires neither SSH keys nor GitHub deployment secrets.
