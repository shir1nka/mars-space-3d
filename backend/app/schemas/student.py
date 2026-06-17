from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class StudentResponse(BaseModel):
    id: str
    first_name: str
    last_name: str
    avatar_url: Optional[str] = None
    coins: int
    xp: int
    level: int
    
    class Config:
        from_attributes = True


class StudentProfileResponse(BaseModel):
    id: str
    first_name: str
    last_name: str
    avatar_url: Optional[str] = None
    coins: int
    xp: int
    level: int
    streak: Optional["StreakInfo"] = None
    badges: list["BadgeInfo"] = []
    
    class Config:
        from_attributes = True


class StreakInfo(BaseModel):
    current_streak: int
    longest_streak: int
    
    class Config:
        from_attributes = True


class BadgeInfo(BaseModel):
    id: str
    name: str
    description: Optional[str] = None
    icon_url: Optional[str] = None
    
    class Config:
        from_attributes = True
