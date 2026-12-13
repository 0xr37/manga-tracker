MANGA TRACKER
Web Development and Deployment
TU Dublin

GITHUB REPOSITORY
https://github.com/0xr37/manga-tracker

PREREQUISITES
- Docker Desktop with Docker Compose
- Internet connection for the external manga API
- Web browser
- Port 3000 available

INSTALLATION

1. Open a terminal in the application directory containing
   compose.yaml and Dockerfile.

2. Copy .env.example to .env.

   Windows PowerShell:
   Copy-Item .env.example .env

   Linux/macOS:
   cp .env.example .env

3. Open .env and replace both JWT secret placeholders with
   different, securely generated random secrets.
   Keep the token expiry settings unchanged.

4. Start the application:
   docker compose up -d --build

5. Open the application:
   http://localhost:3000

6. Verify server health:
   http://localhost:3000/health

DATABASE

PostgreSQL 16 runs inside Docker.
The database is automatically created using init.sql.
Public manga data is automatically imported using seed.sql.

The supplied database export contains:
- 206 manga records
- 20 genres
- 514 manga-genre associations
- 206 manga references

No personal accounts, password hashes, personal collections
or authentication tokens are included in the export.

Database initialisation runs automatically when a new
PostgreSQL volume is created.

APPLICATION FEATURES

- Responsive manga discovery interface
- Popular manga browsing
- Asynchronous manga search using the Tenrai REST API
- Genre, status and manga type filtering
- Sorting and manga detail pages
- User registration and login
- Persistent personal manga collections
- Reading progress and status tracking
- Ratings and reviews
- Backend profile and social endpoints

TECHNOLOGIES

- HTML, CSS and JavaScript
- Node.js 22 and Express
- PostgreSQL 16
- Docker and Docker Compose
- Tenrai REST API
- JWT authentication and bcrypt password hashing

SECURITY

- HTTP-only authentication cookies
- Parameterised SQL queries
- Input validation
- Protected endpoints and ownership checks
- Refresh token validation and revocation
- API and authentication rate limiting
- Request body size limits

The supplied Docker configuration is intended for local
development and assessment, not public production hosting.
Rate limiting uses an in-memory store.

STOPPING THE APPLICATION

docker compose down

This preserves the database volume and saved user data.

Do not use docker compose down -v unless you intentionally
want to permanently remove the application's database.
