from pydantic import BaseModel, EmailStr
from datetime import date
from typing import Optional, List

# Employee Schemas
class EmployeeBase(BaseModel):
    employee_id: str
    full_name: str
    email: EmailStr
    department: str

class EmployeeCreate(EmployeeBase):
    pass

class Employee(EmployeeBase):
    # We return the SQLAlchemy object which maps to this
    class Config:
        from_attributes = True

# Attendance Schemas
class AttendanceBase(BaseModel):
    employee_id: str
    date: date
    status: str # "Present", "Absent"

class AttendanceCreate(AttendanceBase):
    pass

class Attendance(AttendanceBase):
    id: int
    class Config:
        from_attributes = True

class AttendanceSummary(BaseModel):
    employee_id: str
    present_days: int
    absent_days: int

class DailyAttendance(BaseModel):
    employee_id: str
    full_name: str
    department: str
    status: str
    date: date

# Dashboard Schemas
class DashboardStats(BaseModel):
    totalEmployees: int
    presentToday: int
    absentToday: int
