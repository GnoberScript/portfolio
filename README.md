# Benjamin Rebong — Portfolio

React and Vite portfolio with an EgoDex-inspired dark and green theme, CSS 3D background elements, and current experience, skills, and resume downloads.

## Development

Install Node.js, then run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite, usually http://localhost:5173.

## Production

```powershell
npm.cmd run build
npm.cmd run preview
```

Deploy the generated `dist` directory. The build includes the resume PDFs and their HTML sources from `public/`.

## Resume

The portfolio's **Download resume** button uses Version 2:

- HTML source and print preview: `public/resume-v2.html`
- Published one-page PDF: `public/Benjamin-Rebong-Resume-V2.pdf`
- Shared photo: `public/resume-portrait.jpg`

Version 1 is retained at `public/resume.html` and `public/Benjamin-Rebong-Resume.pdf` for comparison. After editing an HTML resume, use its **Print / save PDF** control with A4 paper and browser headers/footers disabled, then replace the matching PDF.

## Portfolio content

- Introduction and resume link: `src/components/Hero.jsx`
- Experience and workflow details: `src/components/WorkExperience.jsx`
- Skills and tool icons: `src/components/TechStack.jsx`
- Theme: `src/styles/egodex-theme.css`
- Background objects and cursor effect: `src/components/EgodexBackground.jsx` and `src/styles/egodex-background.css`

The header's **robot icon** toggles between the original blue design and the green EgoDex design. The browser remembers the selected theme locally.

Type **gnober** outside text fields to reveal a small chip robot briefly. The shortcut ignores editable fields, modifier-key shortcuts, and incomplete sequences left idle for more than 1.6 seconds.

In the green theme, on desktop viewports at least 1280px wide, click either background microchip or focus it and press Enter/Space to light its circuits briefly. Repeated activation extends the effect. Smaller viewports keep the chips decorative so they do not compete with foreground content.

The background reduces motion on mobile and respects the operating system's reduced-motion setting. Vite excludes PDFs from file watching to avoid Windows file-lock errors; restart the dev server after adding a new PDF filename.
