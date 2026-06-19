from pydantic import BaseModel


class ReportCreate(BaseModel):
    title: str
    description: str
    location: str

    latitude: str | None = None
    longitude: str | None = None