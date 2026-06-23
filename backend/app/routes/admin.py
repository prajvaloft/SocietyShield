from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.dependencies import (
    get_current_user,
    get_admin_user
)
from app.models.user import User
from app.database import get_db
from app.models.report import Report
from app.websocket_manager import manager

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


@router.get("/pending-reports")
def pending_reports(
    current_user: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    reports = (
        db.query(Report)
        .filter(Report.status == "pending")
        .all()
    )

    return reports


@router.post("/verify-report/{report_id}")
async def verify_report(
    report_id: int,
    current_user: User = Depends(get_admin_user),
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

    # Prevent double verification
    if report.status == "verified":
        raise HTTPException(
            status_code=400,
            detail="Report already verified"
        )

    report.status = "verified"

    # Push status change to DB before counting
    db.flush()

    verified_reports = (
        db.query(Report)
        .filter(
            Report.status == "verified",
            Report.location == report.location
        )
        .all()
    )

    count = len(verified_reports)

    if count >= 5:
        severity = "critical"
    elif count >= 3:
        severity = "high"
    elif count >= 2:
        severity = "medium"
    else:
        severity = "low"

    for item in verified_reports:
        item.severity = severity

    db.commit()
    db.refresh(report)

    await manager.broadcast(
        "report_verified"
    )

    return {
        "message": "Report verified",
        "report_id": report.id,
        "severity": report.severity,
        "count": count
    }


@router.post("/reject-report/{report_id}")
async def reject_report(
    report_id: int,
    current_user: User = Depends(get_admin_user),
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

    await manager.broadcast(
        "report_rejected"
    )

    return {
        "message": "Report rejected",
        "report_id": report.id
    }