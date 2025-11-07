# Philippine Pop Culture - Digital Output

A digital showcase of Philippine pop culture artifacts from the 2000s era, organized by categories: Cultural, Social, Economic, Political, and Environmental.

🌐 **Live Website:** [View on GitHub Pages](https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/)

## Quick Start - Push to GitHub

### Option 1: Use the PowerShell Script (Easiest)

1. Open PowerShell in this directory
2. Run: `.\push-to-github.ps1`
3. Enter your GitHub repository URL when prompted
4. Follow the on-screen instructions

### Option 2: Manual Push

1. Create a repository on GitHub (make it **Public**)
2. Run these commands:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

3. Enable GitHub Pages:
   - Go to Repository → Settings → Pages
   - Source: `main` branch, `/ (root)` folder
   - Save

See `GITHUB_SETUP.md` for detailed instructions.

## Features

- **Category-based Navigation**: Filter artifacts by category (Cultural, Social, Economic, Political, Environmental)
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Image Gallery**: Beautiful grid layout showcasing all artifacts with hover effects
- **Modern UI**: Clean, professional design with smooth animations

## Project Structure

```
.
├── index.html          # Main HTML file
├── styles.css          # Styling and layout
├── script.js           # Interactive functionality
├── README.md           # This file
└── ARTIFACTS/          # Image assets organized by category
    ├── Cultural/
    ├── Social/
    ├── Economic/
    ├── Political/
    └── Environmental/
```

## Hosting on GitHub Pages (Free!)

GitHub Pages provides free hosting for static websites. Here's how to set it up:

### Option 1: Using the `docs` folder (Recommended)

1. Create a `docs` folder in your repository
2. Move `index.html`, `styles.css`, and `script.js` to the `docs` folder
3. Keep the `ARTIFACTS` folder in the root (or move it to `docs` as well)
4. Go to your repository on GitHub
5. Navigate to **Settings** → **Pages**
6. Under **Source**, select `docs` folder
7. Click **Save**
8. Your site will be available at: `https://[your-username].github.io/[repository-name]/`

### Option 2: Using the root directory

1. Keep all files in the root directory
2. Go to your repository on GitHub
3. Navigate to **Settings** → **Pages**
4. Under **Source**, select `main` (or `master`) branch and `/ (root)` folder
5. Click **Save**
6. Your site will be available at: `https://[your-username].github.io/[repository-name]/`

### Option 3: Using a `gh-pages` branch

1. Create a new branch called `gh-pages`
2. Move all website files to this branch
3. Push the branch to GitHub
4. GitHub will automatically detect and host it

## Local Development

To view the website locally:

1. Simply open `index.html` in your web browser
2. Or use a local server:
   - **Python**: `python -m http.server 8000`
   - **Node.js**: `npx http-server`
   - **VS Code**: Use the "Live Server" extension

## Categories

- **Cultural**: Anime, K-Pop, Movies, Teleserye, Iconic Songs
- **Social**: OFW Boom, Computer Shops, Friendster, Texting, Jejemons, etc.
- **Economic**: Call Centers, DVDs, OFW Remittances, Spotify, YouTube
- **Political**: EDSA 2 documentation
- **Environmental**: Art Junk, Payatas, Thrift Shops, Tree Planting, Typhoon Ondoy

## Notes

- All images are stored in the `ARTIFACTS` folder
- The website uses relative paths, so make sure the folder structure is maintained
- If an image fails to load, a placeholder will be shown automatically

## License

This project is for educational purposes as part of the Philippine Pop Culture course.


