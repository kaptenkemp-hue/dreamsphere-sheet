# Publishing to GitHub Pages (free)

You need a GitHub account (free). Nothing else is required: no installs, no build, no secrets.

## Easiest path (about 3 minutes, all in the browser)
1. Sign in at https://github.com and click **+ -> New repository**. Name it `dreamsphere-sheet`, set it **Public**, click **Create repository**.
2. On the new repo page click **uploading an existing file**. Open the `F:\Dreamsphere` folder, select everything **except** the `.git` and `out` folders (select all, then ctrl-click those two to deselect), and drag it into the browser. Click **Commit changes**.
3. Go to **Settings -> Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After about a minute the site is live at `https://<your-username>.github.io/dreamsphere-sheet/`.

## If you would rather have me do it
Approve installing the GitHub CLI and then run `gh auth login` once (a one-time code in your browser). I then create the repo, push, and enable Pages myself. Credentials stay on this machine.

## Later changes
Edit files and re-upload, or ask me to push. The live site updates about a minute after each change.
