# BrightCoat website: start to finish

## 1. Install (once)
- Node.js 22 LTS: https://nodejs.org
- Git: https://git-scm.com
- VS Code: https://code.visualstudio.com
- Free accounts on https://github.com and https://render.com

## 2. Run it live on your computer
Unzip, open the `brightcoat` folder in VS Code, open Terminal > New Terminal:

    npm install
    npm run dev

Open http://localhost:3000. Every time you save a file, the page updates.
Stop with Ctrl + C.

## 3. Put it on GitHub
On GitHub click "New repository", name it `brightcoat`, and do NOT add a README. Then:

    git init
    git add .
    git commit -m "First version of BrightCoat website"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/brightcoat.git
    git push -u origin main

If Git asks who you are:

    git config --global user.name "Your Name"
    git config --global user.email "you@example.com"

## 4. Host on Render
1. Render dashboard > New > Static Site.
2. Connect GitHub and choose the `brightcoat` repo.
3. Branch: `main`
4. Build command: `npm install && npm run build`
5. Publish directory: `out`
6. Click Create. Your site gets an address ending in onrender.com.

## 5. Update the live site
    git add .
    git commit -m "Describe the change"
    git push

Render rebuilds automatically.

## 6. What to edit
- Text, services, phone numbers, colours to try: `lib/data.js` and the files in `app/`
- Design and animations: `app/globals.css`
- Photos: `public/` (replace a file, keep the same name)

## 7. Before showing the client
- Replace the photos (cut from the poster, so a bit soft) with sharp photos of real BrightCoat work.
- Confirm both numbers and the wording of the services and steps.
- Test Call and WhatsApp on a phone.
- Own domain: buy one, then Render > Settings > Custom Domains.

## If something fails
- `npm` not recognised: reinstall Node, then restart VS Code.
- Render build fails: run `npm run build` locally and read the first error.
- Push rejected: check the repo was created empty and the username is right.
