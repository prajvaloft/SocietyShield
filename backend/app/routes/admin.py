from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.report import Report

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


@router.get("/pending-reports")
def pending_reports(db: Session = Depends(get_db)):

    reports = (
        db.query(Report)
        .filter(Report.status == "pending")
        .all()
    )

    return reports


@router.post("/verify-report/{report_id}")
def verify_report(
    report_id: int,
    db: Session = Depends(get_db)
):

    report = (
        db.query(Report)
        .filter(Report.id == report_id)
        .first()
    )

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    report.status = "verified"

    db.commit()

    return {
        "message": "Report verified",
        "report_id": report.id
    }


@router.post("/reject-report/{report_id}")
def reject_report(
    report_id: int,
    db: Session = Depends(get_db)
):

    report = (
        db.query(Report)
        .filter(Report.id == report_id)
        .first()
    )

    if not report:
        raise HTTPException(
            status_code=404,
            detail="Report not found"
        )

    report.status = "rejected"

    db.commit()

    return {
        "message": "Report rejected",
        "report_id": report.id
    }