from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.report import Report

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics"]
)

@router.get("/hotspots")
def get_hotspots(db: Session = Depends(get_db)):

    reports = (
        db.query(Report)
        .filter(Report.status == "verified")
        .all()
    )

    result = {}

    for report in reports:

        location = report.location

        if location not in result:
            result[location] = {
                "location": location,
                "count": 0,
                "severity": report.severity
            }

        result[location]["count"] += 1

    return list(result.values())