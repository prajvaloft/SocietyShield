from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime

from app.database import Base


class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)
    description = Column(String, nullable=False)
    location = Column(String, nullable=False)
    latitude = Column(String, nullable=True)
    longitude = Column(String, nullable=True)
    severity = Column(String, default="low")
    status = Column(String, default="pending")

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )