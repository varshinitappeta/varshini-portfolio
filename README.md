# Tappeta Varshini – Personal Portfolio

A responsive, horizontal-sliding personal portfolio website crafted for **Tappeta Varshini** (Computer Science & Engineering Student | Aspiring Software Engineer) using a refined **Lilac + Butter Yellow** pastel design theme.

Instead of a traditional vertically scrolling page, each of the eight portfolio sections is presented as a full-viewport storytelling slide with smooth left-to-right navigation.

## Highlights

- **8 Dedicated Storytelling Slides:** Home, About Me, Education, Technical Skills, Projects, Certifications & Achievements, Paper Publication, and Contact.
- **Horizontal Navigation Suite:**
  - Floating left/right navigation arrows (and compact bottom controls on mobile).
  - Keyboard shortcuts (`←`, `→`, `Home`, `End`).
  - Mouse drag gestures with edge resistance.
  - Touch swipe support on mobile with vertical scroll preservation.
  - Horizontal trackpad swipe support.
  - Clickable top navigation pills and bottom dot indicators.
  - URL hash synchronization (`/#home`, `/#projects`, `/#contact`, etc.).
- **Interactive Experience:**
  - Project details modal with verified live links and honest placeholders where repository/live URLs are not yet published.
  - One-click Copy ISBN, Copy Citation, and Copy Email utilities.
  - Validated contact form with optional backend endpoint integration (`VITE_CONTACT_FORM_ENDPOINT`) and a transparent `mailto:` draft fallback (no fake submission messages).
- **Accessibility & Motion:**
  - Respects `prefers-reduced-motion`.
  - Uses `inert` and `aria-hidden` on off-screen slides to keep keyboard focus trapped cleanly inside the active page.
  - Responsive inner vertical scroll fallback prevents clipping on short or narrow phone screens.

## Tech Stack

- **React** (via Vite)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **JavaScript (ES6+)**
- **Lucide React** icons
- **CSS Animations & Transitions**
- **Vercel** deployment configuration (`vercel.json`)

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BackgroundDecor.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   └── SlideNavControls.jsx
│   ├── data/
│   │   └── portfolio.js          # Single source of truth for portfolio content
│   ├── sections/
│   │   ├── HomeSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── CertificationsSection.jsx
│   │   ├── PublicationSection.jsx
│   │   └── ContactSection.jsx
│   ├── App.jsx                   # Horizontal slider engine & state
│   ├── index.css                 # Theme tokens, gradients, keyframes
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Local Development

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

> **Windows PowerShell note:** If script execution policy blocks `npm.ps1`, use `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.

## Contact Form Integration (Optional)

By default, submitting the contact form validates your input and opens a pre-filled `mailto:` draft in your email client alongside a **Copy Draft** button—it never displays a fake "Message sent!" confirmation.

To enable direct form submission:

1. Create a free form endpoint (e.g., [Formspree](https://formspree.io/) or a custom API route accepting JSON `POST`).
2. Copy `.env.example` to `.env` locally (or add the variable in **Vercel → Project Settings → Environment Variables**):
   ```env
   VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. Rebuild or redeploy. The form will automatically send real `POST` requests and display genuine server success/error feedback.

## Updating Project Repository Links

Update `repoUrl` or `liveUrl` in `src/data/portfolio.js` whenever a project repository or live deployment becomes available. No repository links have been invented.

## GitHub & Vercel Automated Deployment

1. **Initialize Git & Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website for Tappeta Varshini"
   git branch -M main
   git remote add origin https://github.com/varshinitappeta/varshini-portfolio.git
   git push -u origin main
   ```
2. **Connect to Vercel:**
   - Sign in to [Vercel](https://vercel.com/) with your GitHub account.
   - Click **Add New → Project** and import your GitHub repository.
   - Vercel automatically detects **Vite** (configured in `vercel.json`):
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`
   - *(Optional)* Add `VITE_CONTACT_FORM_ENDPOINT` under **Environment Variables**.
   - Click **Deploy**.
3. **Automated Deployments:** Every push to the `main` branch automatically triggers a fresh production build and deployment on Vercel.

---

© Tappeta Varshini • Built with React, Vite & Tailwind CSS
