from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.report import Report
from app.schemas.report import ReportCreate

router = APIRouter()


@router.post("/report")
def create_report(report: ReportCreate, db: Session = Depends(get_db)):

    new_report = Report(
        title=report.title,
        description=report.description,
        location=report.location,
        latitude=report.latitude,
        longitude=report.longitude
        

    )

    db.add(new_report)
    db.commit()
    db.refresh(new_report)

    return {
        "message": "Report submitted successfully",
        "id": new_report.id
    }


@router.get("/reports")
def get_reports(db: Session = Depends(get_db)):

    reports = db.query(Report).all()

    return reports