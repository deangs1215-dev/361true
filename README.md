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

Open http://127.0.0.1:3610.

## GitHub and xneelo

The GitHub Actions workflow builds a static website on each push to main and on manual runs. Download its `361true-xneelo` artifact for hosting.

To create the same export locally in PowerShell:

```powershell
$env:STATIC_EXPORT = "true"
npm.cmd run build
Remove-Item Env:STATIC_EXPORT
```

The resulting `out/` folder contains the deployable website. Upload its contents, including `_next/`, to the confirmed xneelo website directory, normally `public_html/`. Keep a backup of the current hosted website before replacing it. The deployment artifact contains the browser interactions and assets.

The workflow currently produces the deployment artifact. Connecting automatic uploads requires the hosting destination and deployment credentials to be configured securely.

## Explore the homepage

The laptop automatically cycles through seven sample applications every three seconds. Use the magnifying glass to open a larger workspace. Rotation pauses while that view is open and resumes when you close it. A pause/play control is also available. Each application card opens its corresponding demo. The requirements builder, approach stages and order-to-report journey are interactive.

## Project files

- `app/page.tsx` contains the homepage sections, navigation, requirements builder and enquiry preview.
- `components/Dashboard.tsx` holds the seven interactive frontend demonstrations.
- `components/Modules.ts` defines module names, requirements and descriptions.
- `components/Cube.tsx` supplies the animated decorative cube.
- `app/globals.css` controls layout, responsive styling and reduced-motion behaviour.
- `public/approved-logo.png` and `public/approved-hero.png` are the supplied originals. The hero layers a rendered React workspace over the artwork’s screen.

## Scope

This is a marketing homepage with illustrative data. The modules do not connect to customer accounts. The enquiry form is labelled as a preview and delivery is disabled until a recipient and secure delivery service are configured. The navigation targets sections within the homepage.


