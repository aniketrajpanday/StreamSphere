# StreamSphere

**OTT Streaming Demo Platform**

StreamSphere is a demo OTT streaming platform built using Next.js, TypeScript, Node.js and Express.js.

## Features

- Media catalog with search and category filters
- Sample video playback
- Playback session creation
- Subscription plan selection (demo only)
- Watch history and progress tracking
- User playlists
- Admin content management
- REST API with Express.js

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express.js
- API: REST

## Project Structure

```text
StreamSphere/
├── api/
│   ├── index.js
│   └── package.json
├── web/
│   ├── app/
│   └── package.json
└── README.md
```

## Run Locally

### 1. Start Backend

```bash
cd api
npm install
node index.js
```

Backend: http://localhost:5000

### 2. Start Frontend

Open another terminal:

```bash
cd web
npm install
npm run dev
```

Frontend: http://localhost:3000

## API Endpoints

| Method | Endpoint |
|---|---|
| GET | /api/content |
| GET | /api/content/:id |
| GET/POST | /api/subscription |
| POST | /api/playback/:id |
| POST | /api/progress |
| GET | /api/history |
| GET/POST | /api/playlists |
| GET/POST | /api/admin/content |
| GET | /api/health |

## Current Limitations

This repository is a learning/demo MVP, not a production-ready OTT platform.

- Data is stored in memory and resets when the server restarts.
- Sample public video URLs are used.
- Authentication and role-based access control are not implemented.
- No PostgreSQL or Redis integration.
- No real payment gateway.
- No production media upload, transcoding or CDN.
- Automated tests, Docker, CI/CD and production deployment are pending.
- Playback expiry and replay protection are not fully implemented.

## Purpose

Created as part of the Orion LMS Technical Skills Evaluation Project 14.
