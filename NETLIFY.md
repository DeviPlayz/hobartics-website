# Put the Hobartics website on Netlify Free

The site is plain HTML, CSS and JavaScript. It needs no build step and no custom domain.
This guide uses PowerShell on Windows. The website folder is `C:\Users\ruhaa\Documents\hobartics-website`.

Open PowerShell and start in the website folder:

```powershell
cd C:\Users\ruhaa\Documents\hobartics-website
```

Do not use paths like `/c/Users/...` in PowerShell, and do not run the `.sh` scripts from PowerShell.

## Option A: no install (Netlify Drop) - easiest

1. Open https://app.netlify.com/drop and sign up or log in (free).
2. Drag `hobartics-netlify.zip` from the website folder onto the Drop page.
3. Netlify gives you an address like `https://random-name.netlify.app`.
4. In Netlify, open Site configuration -> Change site name, and set `hobartics37028`.
   The address becomes `https://hobartics37028.netlify.app` if that name is free.
5. Run the URL update step below with your new address, then make a fresh zip (ask me) and drop it in again.

## Option B: deploy script (Netlify CLI)

Needs Node.js LTS from https://nodejs.org. Install it, close PowerShell, open a new PowerShell window.

```powershell
cd C:\Users\ruhaa\Documents\hobartics-website
powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1
```

- The first run asks you to log in. A browser tab opens; approve it.
- When it asks to link a site, choose **Create & configure a new site**, then use the name `hobartics37028`.
- The script copies only the site files into `.netlify-dist` and deploys that folder to production.
- Later runs only need the same `powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1` command.

Check what would be uploaded, without uploading (works without Node.js):

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1 -DryRun
```

To skip the browser login, make a personal access token in Netlify
(User settings -> Applications -> Personal access tokens), then in PowerShell:

```powershell
$env:NETLIFY_AUTH_TOKEN = "your-token"
powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1
Remove-Item Env:\NETLIFY_AUTH_TOKEN
```

Do not paste the token into chat and do not save it in the website folder.

## After the first Netlify deploy: set the Netlify address

The share tags, `robots.txt` and `sitemap.xml` still hold the old freebuff.site address.
Point them to your new Netlify address (use your real one):

```powershell
powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 https://hobartics37028.netlify.app
powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1
```

For Netlify Drop users: run only the `set-site-url.ps1` command, ask me to make a new zip, and drag the new zip in.

## When you get hobarticsftc.com later

1. Buy the domain.
2. In Netlify: Domain management -> Add a domain -> enter `hobarticsftc.com` and follow the DNS record it shows.
3. In PowerShell, in the website folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\set-site-url.ps1 https://hobarticsftc.com
powershell -ExecutionPolicy Bypass -File .\deploy-netlify.ps1
```

That updates the canonical links, share preview image and URL, `robots.txt` and `sitemap.xml` in one step.
`set-site-url.ps1` remembers the current address in `.site-url`, so you can run it again any time.

## What is in the folder

- Site files: `index.html`, `drivecoach.html`, `styles.css`, `main.js`, `assets/`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, favicon files and icon PNGs.
- `netlify.toml`: Netlify settings (publish the folder as-is and add a few safety headers).
- `deploy-netlify.ps1`, `deploy-netlify.sh`: stage the site files and deploy with the Netlify CLI (`.ps1` for PowerShell, `.sh` for Git Bash).
- `set-site-url.ps1`, `set-site-url.sh`: rewrite the public base URL in the site files.
- `.site-url`: the current public base URL used by the URL scripts.
- `hobartics-netlify.zip`: ready-to-drop zip for Option A.
- Not uploaded: `.git`, `.netlify-dist`, the scripts, this guide and the zip.
