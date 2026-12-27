# MedRDV backend

Run from the repository root with `uv run uvicorn backend.app.main:app --reload`.
Run the tests with `uv run pytest backend/tests`.

One FastAPI application serves all modules. The React development server
checks `GET /v1/health`. Business routes use the brief's `/api/v1` prefix.

| Module | Responsibility |
| --- | --- |
| identity | Accounts, authentication, roles and consent |
| appointments | Bookings, slots, waitlists and overbooking |
| predictions | No-show inference and explanations |
| reminders | Reminder preferences and simulated delivery |
| assistant | Chat, agents and document retrieval |
| analytics | Dashboard metrics and reports |

Each module exposes its router through `__init__.py`. Define paths in
`router.py` and add local schemas, services, models and repositories as
needed. Keep writes to a module's tables inside that module. Expose operations
for other modules through its public interface and call them in process.
For example, the assistant should call the appointments module to reschedule
a booking.

Keep common infrastructure in `app/shared/` and database migrations in
`migrations/`. Model training and notebooks live in the repository's `ML/`
directory.
