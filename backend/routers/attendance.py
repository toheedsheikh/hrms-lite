from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date
import database, models, schemas

# Using no prefix to handle exact paths like /attendance-summary
router = APIRouter(
    tags=["attendance"]
)

@router.post("/attendance", response_model=schemas.Attendance, status_code=status.HTTP_201_CREATED)
def mark_attendance(attendance: schemas.AttendanceCreate, db: Session = Depends(database.get_db)):
    # Check if employee exists
    employee = db.query(models.Employee).filter(models.Employee.employee_id == attendance.employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Check if attendance already marked for this date
    existing_attendance = db.query(models.Attendance).filter(
        models.Attendance.employee_id == attendance.employee_id,
        models.Attendance.date == attendance.date
    ).first()

    if existing_attendance:
        raise HTTPException(status_code=400, detail="Attendance already marked for this date")

    new_attendance = models.Attendance(**attendance.model_dump())
    db.add(new_attendance)
    db.commit()
    db.refresh(new_attendance)
    return new_attendance

@router.get("/attendance/{employee_id}", response_model=List[schemas.Attendance])
def read_attendance(employee_id: str, date: Optional[date] = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Attendance).filter(models.Attendance.employee_id == employee_id)
    if date:
        query = query.filter(models.Attendance.date == date)
    
    return query.all()

@router.get("/attendance-summary/{employee_id}", response_model=schemas.AttendanceSummary)
def get_attendance_summary(employee_id: str, db: Session = Depends(database.get_db)):
    employee = db.query(models.Employee).filter(models.Employee.employee_id == employee_id).first()
    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    present_count = db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id,
        models.Attendance.status == "Present"
    ).count()

    absent_count = db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id,
        models.Attendance.status == "Absent"
    ).count()

    return schemas.AttendanceSummary(
        employee_id=employee_id, 
        present_days=present_count,
        absent_days=absent_count
    )

@router.get("/attendance", response_model=List[schemas.DailyAttendance])
def get_daily_attendance(date: date, db: Session = Depends(database.get_db)):
    # Join Attendance and Employee tables
    results = db.query(models.Attendance, models.Employee).join(
        models.Employee, models.Attendance.employee_id == models.Employee.employee_id
    ).filter(
        models.Attendance.date == date
    ).all()

    daily_report = []
    for att, emp in results:
        daily_report.append(schemas.DailyAttendance(
            employee_id=emp.employee_id,
            full_name=emp.full_name,
            department=emp.department,
            status=att.status,
            date=att.date
        ))
    
    return daily_report
