# CS 4347 Practice Final

20 multiple-choice and 9 free-response questions with reveal buttons, diagrams, a 75-minute timer and a printable blank copy. Plain HTML, CSS and JavaScript: nothing to install or build.

## Files

| File | What it is |
|------|------------|
| `index.html` | The exam |
| `style.css` | Styling and diagrams' colors |
| `app.js` | Reveal buttons, scoring, timer, saved answers |
| `README.md` | These instructions |

## Try it on your computer

Unzip the folder and double-click `index.html`. It opens in your browser.

## Put it on GitHub Pages (website only, no git needed)

1. Sign in at https://github.com (create a free account if needed).
2. Click **+** (top right), then **New repository**.
3. Name it, for example `cs4347-practice`. Choose **Public** (required for Pages on a free account). Turn **Add README** on. Click **Create repository**.
4. On the repository page, click **Add file**, then **Upload files**.
5. Open the unzipped folder, select the **four files inside it** and drag them into the page. Do not drag the folder itself: `index.html` must sit at the top level of the repository.
6. Click **Commit changes**.
7. Go to **Settings**, then **Pages** (in the left sidebar).
8. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
9. Set **Branch** to `main` and the folder to `/ (root)`. Click **Save**.
10. Wait a few minutes, then refresh that Settings page. It shows your link, usually:

    `https://YOUR-USERNAME.github.io/cs4347-practice/`

Send that link to your friends.

## Or use the command line

Create an **empty** public repository on GitHub first (no README), then run this inside the unzipped folder:

```bash
git init -b main
git add .
git commit -m "Add practice exam"
git remote add origin https://github.com/YOUR-USERNAME/cs4347-practice.git
git push -u origin main
```

Then do steps 7 to 10 above.

## If something goes wrong

- **404 page:** check that `index.html` is at the top level, then wait a few more minutes.
- **No styling or buttons do nothing:** `style.css` and `app.js` must be in the same folder as `index.html`, with those exact names.
- **Changes not showing:** hard-refresh the page (Ctrl+Shift+R, or Cmd+Shift+R on a Mac).

## Before you share

- A GitHub Pages site is public: anyone with the link can open it. The questions are modeled on course material, so check that your course rules allow posting study material like this.
- This is unofficial. Answers were not checked by the instructor.
