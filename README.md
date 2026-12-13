## Run with Docker

```bash
docker compose up --build
```

The API runs at `http://localhost:3000` and PostgreSQL initializes from `init.sql`.

## Main endpoints

- `GET /health` - server health
- `POST /auth/register` - register a user
- `POST /auth/login` - log in
- `POST /auth/refresh` - refresh the access token
- `POST /auth/logout` - log out
- `GET /manga/top` - popular manga
- `GET /manga/search` - search manga
- `GET /manga/:id` - manga details
- `GET /me` - current profile
- `GET /me/profile/:username` - a public profile or an authorized private profile
- `POST /me/follow/:username` - follow a user
- `DELETE /me/follow/:username` - unfollow a user
- `GET /me/followers` and `GET /me/following` - follow lists
- `/me/myManga` - create, read, update, or delete personal manga entries
- `/me/myManga/:userMangaId/rating` - create, update, or delete ratings

Authentication uses HTTP-only `accessToken` and `refreshToken` cookies.