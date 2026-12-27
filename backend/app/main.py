from fastapi import FastAPI

from .modules import (
    analytics,
    appointments,
    assistant,
    identity,
    predictions,
    reminders,
)
from .shared import health

app = FastAPI(title="MedRDV", version="0.1.0")

app.include_router(health.router, prefix="/v1")

for module in (identity, appointments, predictions, reminders, assistant, analytics):
    app.include_router(module.router, prefix="/api/v1")
