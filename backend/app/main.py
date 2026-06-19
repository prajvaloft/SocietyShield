from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.models.report import Report
from fastapi import FastAPI
from app.routes.reports import router as reports_router
from app.routes.admin import router as admin_router
from app.routes.alerts import router as alerts_router
app = FastAPI(
    title="Society Shield API",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(bind=engine)

app.include_router(reports_router)
app.include_router(admin_router)
app.include_router(alerts_router)
@app.get("/")
def home():
    return {
        "message": "Society Shield Backend Running"
    }