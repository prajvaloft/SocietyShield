from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.report import Report

router = APIRouter(
    tags=["Alerts"]
)


@router.get("/alerts")
def get_alerts(
    location: str | None = None,
    db: Session = Depends(get_db)
):

    query = (
        db.query(Report)
        .filter(Report.status == "verified")
    )

    if location:
        query = query.filter(
            Report.location.ilike(location)
        )

    alerts = query.all()

    return alerts