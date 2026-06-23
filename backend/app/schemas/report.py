from pydantic import BaseModel
from app.utils.coordinates import coordinate_to_decimal

class ReportCreate(BaseModel):
    title: str
    description: str
    location: str

    latitude: str | None = None
    longitude: str | None = None