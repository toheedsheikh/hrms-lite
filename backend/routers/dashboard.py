from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import date
import database, models, schemas

router = APIRouter(
    tags=["dashboard"]
)

@router.get("/dashboard", response_model=schemas.DashboardStats)
def get_dashboard_stats(db: Session = Depends(database.get_db)):
    total_employees = db.query(models.Employee).count()
    today = date.today()
    present_today = db.query(models.Attendance).filter(
        models.Attendance.date == today,
        models.Attendance.status == "Present"
    ).count()
    absent_today = db.query(models.Attendance).filter(
        models.Attendance.date == today,
        models.Attendance.status == "Absent"
    ).count()

    return schemas.DashboardStats(
        totalEmployees=total_employees,
        presentToday=present_today,
        absentToday=absent_today
    )
