from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class ProfileUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str | None = Field(default=None, min_length=1, max_length=100)


class EmployeeSkillCreate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    skill_id: str
    proficiency_level: str
    years_of_experience: float | None = Field(default=None, ge=0)


class EmployeeSkillUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")

    proficiency_level: Literal[
        "beginner",
        "intermediate",
        "advanced",
        "expert",
    ] | None = None

    years_of_experience: float | None = Field(default=None, ge=0)
