import uuid
from datetime import datetime, timezone

from sqlalchemy import DateTime, ForeignKey, Boolean, Uuid
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


class PremiumSubscription(Base):
    __tablename__ = "premium_subscriptions"
    
    id: Mapped[uuid.UUID] = mapped_column(Uuid, primary_key=True, default=uuid.uuid4)
    student_id: Mapped[uuid.UUID] = mapped_column(Uuid, ForeignKey("students.id"), unique=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(timezone.utc))
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)
