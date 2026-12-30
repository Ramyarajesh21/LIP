# Backend foundation

Phase 3.2B establishes an independent Node.js + Express API shell. Install declared dependencies in an approved setup step, copy `.env.example` to a local environment file, then run `npm start` from this directory. The API binds to `127.0.0.1:3001` by default. Database configuration uses `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, `PGPASSWORD`, and `PGSSLMODE`; credentials are not committed.

`GET /api/health` reports process health only. The four submission routes continue to return 503 until Phase 3.2D; no request is stored and no success response is sent. The pool is only created when explicitly called. No production connection or attachment storage is included.

From `backend/`, run `npm run db:migrate` to apply versioned migrations or `npm run db:rollback` to drop the latest schema represented by the current rollback script. Rollback deletes all four submission tables and their data; back up and confirm the target database before running it. Migration commands require configured local PostgreSQL credentials and have not been run as part of this phase.
