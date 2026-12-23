# Connectly — Route Posts Social App

A React + Tailwind CSS social application for the Route Posts API.

## Included
- Sign up and sign in
- Protected application routes
- Home feed with pagination
- Create, edit and delete posts (with optional image)
- Post details and comments (create, edit and delete)
- User profile and own posts
- Change password

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## API configuration

The `.env` file is configured with:

```env
VITE_API_URL=https://route-posts.routemisr.com
```

The API base URL intentionally does **not** include `/api`. If you change it, restart the Vite server.

## Notes

The app uses the Route Posts API endpoints for authentication, posts, comments, profile data, and password changes. API permissions and exact server-side validation are controlled by the API. If the API returns an error, the message is displayed in the app. Comment update uses `PUT /posts/:postId/comments/:commentId`; if that operation is not enabled on the current API, the server may reject it even though the UI action is present.
