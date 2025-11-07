# GitHub Pages Setup Instructions

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in to your account
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Name your repository (e.g., `philippine-pop-culture` or `ppc-digital-output`)
5. Make it **Public** (required for free GitHub Pages)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click **Create repository**

## Step 2: Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
cd "C:\Users\Msi\Documents\MMDC\PPC TA"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Replace:**
- `YOUR_USERNAME` with your GitHub username
- `YOUR_REPO_NAME` with the repository name you created

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select:
   - Branch: **main**
   - Folder: **/ (root)**
5. Click **Save**

## Step 4: Access Your Live Website

Your website will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

**Note:** It may take a few minutes for the site to be available after enabling GitHub Pages.

## Alternative: Using GitHub Desktop

If you prefer a graphical interface:

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Sign in with your GitHub account
3. Click **File** → **Add Local Repository**
4. Select your project folder: `C:\Users\Msi\Documents\MMDC\PPC TA`
5. Click **Publish repository**
6. Follow the prompts to publish to GitHub
7. Then follow Step 3 above to enable GitHub Pages

## Troubleshooting

- If images don't load, check that file paths in `index.html` are correct
- Make sure all files are committed and pushed to GitHub
- GitHub Pages may take 5-10 minutes to update after changes
- Clear your browser cache if you don't see updates

## Need Help?

If you encounter any issues, check:
- GitHub Pages documentation: https://docs.github.com/en/pages
- Make sure your repository is public
- Verify all files are in the repository

