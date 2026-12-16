FRONTEND CHANGES (3 steps)
1. Copy api.js         -> developer-universe/src/services/api.js   (replace)
2. Copy usePageTracking.js -> developer-universe/src/hooks/usePageTracking.js   (optional analytics)
3. In developer-universe/.env set:
     VITE_API_URL=http://localhost:5000/api/v1
     VITE_CV_URL=http://localhost:5000/api/v1/resume
   then restart `npm run dev`.
Make sure the server's FRONTEND_URL equals the address the React app runs on (http://localhost:5173).
