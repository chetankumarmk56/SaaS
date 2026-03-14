from typing import Any
from fastapi import APIRouter

router = APIRouter()

@router.get("/healthz")
def health_check() -> Any:
    return {"status": "ok"}
