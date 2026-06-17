from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class LoginRequest(BaseModel):
    phone: str = Field(..., min_length=7, max_length=20)
    password: str = Field(..., min_length=4)


class SignupRequest(BaseModel):
    phone: str = Field(..., min_length=7, max_length=20)
    password: str = Field(..., min_length=4)
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class RefreshRequest(BaseModel):
    refresh_token: str


class UserResponse(BaseModel):
    id: str
    phone: str
    role: str
    is_active: bool
    student: Optional["StudentBrief"] = None
    
    class Config:
        from_attributes = True


class StudentBrief(BaseModel):
    id: str
    first_name: str
    last_name: str
    avatar_url: Optional[str] = None
    coins: int
    xp: int
    level: int
    
    class Config:
        from_attributes = True
