# Muhammad Abdullah Iqbal — Personal Portfolio

**Live Website:** [https://abdullahiqbal0995-droid.github.io/](https://abdullahiqbal0995-droid.github.io/)

Responsive personal portfolio website for **Muhammad Abdullah Iqbal** (University of Karachi BSCS student & Aspiring DevOps Engineer), built with semantic HTML5, modern CSS3, and vanilla ES6+ JavaScript using a **Midnight Navy**, **Electric Blue**, and **Cyan** design system.

- **Portfolio:** [https://abdullahiqbal0995-droid.github.io/](https://abdullahiqbal0995-droid.github.io/)
- **LinkedIn:** [https://www.linkedin.com/in/muhammadabdullahiqbal/](https://www.linkedin.com/in/muhammadabdullahiqbal/)
- **GitHub:** [https://github.com/abdullahiqbal0995-droid](https://github.com/abdullahiqbal0995-droid)

## Project Structure

```text
Portfolio/
├── index.html          # Main semantic HTML document
├── css/
│   └── styles.css      # Responsive theme, animations, glassmorphism & layout
├── js/
│   └── main.js         # Interactive terminal, CI/CD pipeline, filters, modal & canvas
├── assets/
│   └── favicon.svg     # Custom DevOps terminal SVG favicon
└── README.md           # Project documentation & deployment guide
```

## Features

- **Midnight Navy, Electric Blue & Cyan Theme** with glassmorphic cards, scroll progress bar, and animated network canvas (`prefers-reduced-motion` aware).
- **Interactive DevOps Terminal** in the Hero section supporting commands (`help`, `whoami`, `education`, `skills`, `projects`, `socials`, `ping`, `clear`).
- **Interactive CI/CD Workflow** allowing visitors to click through *Code & Lint*, *CI Build & Test*, *Containerize*, and *Deploy & Monitor* stages.
- **Filterable Skills & Projects** with an interactive **Project Architecture Modal** displaying system flow diagrams.
- **Responsive Navigation** with active scroll-spy and accessible mobile drawer.

## Local Preview

Since this project uses pure HTML, CSS, and JavaScript, you can run it locally using any static HTTP server:

### Option 1: Python
```bash
python -m http.server 8080
```
Open `http://localhost:8080` in your browser.

### Option 2: Node.js (`npx serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the folder in VS Code, right-click `index.html`, and select **Open with Live Server**.

---

## Deployment Instructions

### 1. Deploy to GitHub Pages (Free & Recommended)
This repository is deployed via GitHub Pages at **[https://abdullahiqbal0995-droid.github.io/](https://abdullahiqbal0995-droid.github.io/)**:
1. Repository: `https://github.com/abdullahiqbal0995-droid/abdullahiqbal0995-droid.github.io`
2. Push updates to `main`:
   ```bash
   git add .
   git commit -m "Update portfolio"
   git push
   ```
3. Under **Settings → Pages**, **Source** is set to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Live URL: `https://abdullahiqbal0995-droid.github.io/`.

### 2. Deploy to Vercel
1. Install the Vercel CLI or connect your GitHub repo at [vercel.com](https://vercel.com).
2. With the CLI:
   ```bash
   npm i -g vercel
   vercel --prod
   ```
3. Accept the default static settings (no build command needed; output directory is `.`).

### 3. Deploy to Netlify
1. Log in to [netlify.com](https://www.netlify.com) and click **Add new site → Deploy manually** (drag and drop the `Portfolio` folder) or connect your GitHub repository.
2. Leave **Build command** empty and set **Publish directory** to `.`.

---

## Customization Notes

- **Specific Project Repository URLs:** In `index.html` under `#projects`, each card currently links to your GitHub profile (`https://github.com/abdullahiqbal0995-droid`). Once you publish individual project repositories, replace each `href` with the direct repo URL.
- **Direct Email / Contact Backend:** The contact form in `js/main.js` validates inputs and copies the formatted message to the clipboard for instant pasting on LinkedIn. To send emails directly from the form, add a free [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) endpoint to `<form id="contactForm">`.
