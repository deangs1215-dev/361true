# 361TRUE website

A local Next.js App Router project using React, TypeScript and Tailwind CSS.

## Run locally

Use Node.js 22.12 or newer and npm. In this project folder run:

```sh
npm ci
npm run dev
```

Open the local address printed by Next.js, normally http://127.0.0.1:3000. On Windows, use `npm.cmd` if PowerShell blocks the npm script.

For a production preview:

```sh
npm run build
npm run typecheck
npm start -- -p 3610
```

Open http://127.0.0.1:3610. If Windows locks the default build folder, set `$env:NEXT_BUILD_DIR = ".next-validation"` before building to use an isolated output directory.

## GitHub and xneelo

The GitHub Actions workflow builds a static website on each push to main and on manual runs. Download its `361true-xneelo` artifact for hosting.

To create the same export locally in PowerShell:

```powershell
$env:STATIC_EXPORT = "true"
npm.cmd run build
Copy-Item hosting/contact.php out/contact.php
Remove-Item Env:STATIC_EXPORT
```

The resulting `out/` folder contains the deployable website. Upload its contents, including `_next/`, to the confirmed xneelo website directory, normally `public_html/`. Keep a backup of the current hosted website before replacing it. The deployment artifact contains the browser interactions and assets.

The workflow also supports automatic uploads over explicit FTPS (port 21, verified TLS). In GitHub Settings → Secrets and variables → Actions, add repository secrets `XNEELO_FTP_HOST`, `XNEELO_FTP_USERNAME` and `XNEELO_FTP_PASSWORD`. Use the certificate-matching server hostname supplied by xneelo.

Add repository variable `XNEELO_FTP_DIR` with the confirmed website directory as seen by that FTP user (usually `/public_html/`, or `/` for a user restricted to the website folder). After confirming these settings, set repository variable `XNEELO_DEPLOY_ENABLED` to `true`. Until then the upload job is skipped. Use Actions → Build and deploy website to xneelo → Run workflow for the first deployment; subsequent pushes to main build and deploy automatically.

The `production` environment can have GitHub protection rules. Each deployment first downloads the existing files it will replace and saves them as a 14-day GitHub artifact. A backup failure prevents uploads. The uploader sends assets before HTML and never deletes remote files, mail, databases or unrelated directories. Uploads are not atomic; if one fails, rerun the workflow or restore the backed-up files via FTPS. Keep an independent hosting backup as well. The backup manifest lists newly introduced paths. Verify https://www.361true.co.za/ after each deployment. If a previous site's index.php takes precedence over index.html, resolve that in the hosting panel after backing it up.

## Explore the homepage

The laptop automatically cycles through seven sample applications every six seconds (paused by default when reduced motion is preferred). Use the magnifying glass to open a larger workspace. Rotation pauses while that view is open and resumes when you close it. A pause/play control is also available. Each application card opens its corresponding demo. The requirements builder, approach stages and order-to-report journey are interactive.

## Project files

- `app/page.tsx` contains the homepage sections, navigation, requirements builder and contact form.
- `hosting/contact.php` validates submissions and sends enquiries through xneelo's PHP mail service.
- `components/Dashboard.tsx` holds the seven interactive frontend demonstrations.
- `components/Modules.ts` defines module names, requirements and descriptions.
- `components/Cube.tsx` supplies the animated decorative cube.
- `app/globals.css` controls layout, responsive styling and reduced-motion behaviour.
- `public/approved-logo.png` and `public/approved-hero.png` are the supplied originals. The hero layers a rendered React workspace over the artwork’s screen.

## Scope

This is a marketing homepage with illustrative data. The requirements builder carries selected modules into the contact form. On xneelo, the deployed PHP handler sends enquiries to `dean@361true.co.za`. Replies go to the visitor's address. The Next.js preview does not run PHP. After deploying the export, verify inbox delivery on xneelo.
