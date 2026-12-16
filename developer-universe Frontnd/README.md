# Developer Universe — Waqas Aziz
React + Vite + React Three Fiber portfolio (frontend only).
## Run
    cp .env.example .env   # set VITE_API_URL and social links
    npm install && npm run dev
    npm run build          # production build in dist/
## Before publishing
- Put your CV at `public/Waqas_Aziz_CV.pdf` (or set VITE_CV_URL).
- Edit all content (projects, timeline, achievements) in `src/data/universe.js`.
- Set VITE_GITHUB_URL / VITE_LINKEDIN_URL / VITE_EMAIL; links with no value are hidden.
## Backend contract (separate service; keep API keys server-side)
- `POST {VITE_API_URL}/contact` body `{name,email,subject,message}` → 2xx on success, `{message}` on error.
- `POST {VITE_API_URL}/chat` body `{message,history:[{role,content}]}` → `{reply:string}`.
## Notes
Planet textures are generated procedurally and the avatar is built from primitives, so there are no heavy assets. A 2D fallback renders on weak devices, without WebGL, with reduced-motion on, or via the footer toggle.
# Developer-Universe-3D-Portfolio
Building Developer Universe 🌌, an interactive 3D portfolio website featuring a galaxy-inspired environment, animated planets, project showcases, an AI-powered assistant, and a secure admin dashboard. Developed with React, Three.js, Node.js, Express.js, and Microsoft SQL Server.  Exploring the intersection of creative web design and 3D experiences.
