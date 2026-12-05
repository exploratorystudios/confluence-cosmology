# Deploy the universe model hub

Open `index.html` to preview the site. The chapter explorers and animation use relative paths, so keep the files together. No build or dependencies are required.

## Publish from this repository

1. Commit the `github-pages/` folder and the repository's `.github/workflows/pages.yml` to the default branch.
2. In GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Open **Actions → Publish universe model hub**, then choose **Run workflow**.

The workflow publishes this folder. When editing the local project, copy the updated site files into this folder before deploying.

## Publish from a separate repository

1. Copy the contents of this folder, including `.nojekyll`, into the new repository root.
2. In **Settings → Pages**, choose **Deploy from a branch**. Select the branch that holds the files and **/(root)** as the folder, then save.

[GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
