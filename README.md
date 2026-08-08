# FilmyFlix - Frontend

React frontend for the FilmyFlix Netflix-style movie app.

## Setup

1. Open this folder in VS Code.
2. Open a terminal in VS Code (Terminal → New Terminal) and run:
   ```bash
   npm install
   ```
   This downloads all dependencies (react-router-dom, axios, react-player, etc.) listed in package.json.
3. Make sure the backend is running first (http://localhost:8080).
4. Start the frontend:
   ```bash
   npm start
   ```
5. Opens automatically at http://localhost:3000

## Folder structure

```
src/
 ├── api/axios.js       → axios instance, attaches JWT token automatically
 ├── context/            → AuthContext (stores logged-in user)
 ├── components/         → Navbar, MovieCard, MovieRow
 ├── pages/               → Home, Login, Signup, MovieDetail, Watchlist
 ├── App.js               → routes
 └── index.js
```

## Notes

- Backend must be running on port 8080 with CORS allowing http://localhost:3000 (already configured on backend side).
- Watchlist page expects a `profileId` in localStorage — add profile selection UI as you build out Phase 5.
