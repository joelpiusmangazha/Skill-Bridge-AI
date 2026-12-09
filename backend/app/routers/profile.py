from fastapi import APIRouter, Depends, HTTPException

from app.core.auth import get_current_user
from app.db.user_supabase import get_user_supabase
from app.schemas.profile import EmployeeSkillCreate, EmployeeSkillUpdate, ProfileUpdate


router = APIRouter(prefix="/api/profile", tags=["My Profile"])


@router.get("")
def get_my_profile(
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    user_id = str(current_user.id)

    user_result = (
        user_supabase.table("users")
        .select("user_id, name, email, role, account_status")
        .eq("user_id", user_id)
        .maybe_single()
        .execute()
    )

    if not user_result.data:
        raise HTTPException(status_code=404, detail="User profile not found")

    employee_result = (
        user_supabase.table("employees")
        .select(
            "employee_id, department, job_role, experience_years, "
            "availability_status, weekly_capacity_hours"
        )
        .eq("user_id", user_id)
        .maybe_single()
        .execute()
    )

    return {
        "user": user_result.data,
        "employee": employee_result.data,
    }


@router.patch("")
def update_my_profile(
    profile_update: ProfileUpdate,
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    user_id = str(current_user.id)

    updates = profile_update.model_dump(exclude_unset=True)

    if not updates:
        raise HTTPException(
            status_code=400,
            detail="No profile fields provided",
        )

    if "name" in updates:
        if updates["name"] is None or not updates["name"].strip():
            raise HTTPException(
                status_code=422,
                detail="Name cannot be empty",
            )
        updates["name"] = updates["name"].strip()

    result = (
        user_supabase.table("users")
        .update(updates)
        .eq("user_id", user_id)
        .select("user_id, name, email, role, account_status")
        .maybe_single()
        .execute()
    )

    if not result.data:
        raise HTTPException(
            status_code=404,
            detail="User profile not found",
        )

    return {"user": result.data}


@router.get("/skills")
def get_my_skills(
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    user_id = str(current_user.id)

    employee_result = (
        user_supabase.table("employees")
        .select("employee_id")
        .eq("user_id", user_id)
        .maybe_single()
        .execute()
    )

    if not employee_result.data:
        raise HTTPException(
            status_code=404,
            detail="Employee record not found",
        )

    employee_id = employee_result.data["employee_id"]

    skills_result = (
        user_supabase.table("employee_skills")
        .select(
            "employee_skill_id, proficiency_level, years_of_experience, "
            "skills(skill_id, skill_name, category, description)"
        )
        .eq("employee_id", employee_id)
        .execute()
    )

    return {"skills": skills_result.data}


@router.post("/skills", status_code=201)
def add_my_skill(
    skill: EmployeeSkillCreate,
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    user_id = str(current_user.id)

    employee_result = (
        user_supabase.table("employees")
        .select("employee_id")
        .eq("user_id", user_id)
        .maybe_single()
        .execute()
    )

    if not employee_result.data:
        raise HTTPException(
            status_code=404,
            detail="Employee record not found",
        )

    employee_id = employee_result.data["employee_id"]

    skill_result = (
        user_supabase.table("skills")
        .select("skill_id")
        .eq("skill_id", skill.skill_id)
        .maybe_single()
        .execute()
    )

    if not skill_result.data:
        raise HTTPException(
            status_code=404,
            detail="Skill not found",
        )

    skill_data = {
        "employee_id": employee_id,
        "skill_id": skill.skill_id,
        "proficiency_level": skill.proficiency_level,
        "years_of_experience": skill.years_of_experience,
    }

    result = (
        user_supabase.table("employee_skills")
        .insert(skill_data)
        .select(
            "employee_skill_id, skill_id, proficiency_level, years_of_experience"
        )
        .single()
        .execute()
    )

    return {"skill": result.data}


@router.patch("/skills/{employee_skill_id}")
def update_my_skill(
    employee_skill_id: str,
    skill_update: EmployeeSkillUpdate,
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    updates = skill_update.model_dump(exclude_unset=True)

    if not updates:
        raise HTTPException(
            status_code=400,
            detail="No skill fields provided",
        )

    # proficiency_level is required by the database and cannot be null.
    if "proficiency_level" in updates and updates["proficiency_level"] is None:
        raise HTTPException(
            status_code=422,
            detail="Proficiency level cannot be null",
        )

    result = (
        user_supabase.table("employee_skills")
        .update(updates)
        .eq("employee_skill_id", employee_skill_id)
        .select(
            "employee_skill_id, skill_id, proficiency_level, years_of_experience"
        )
        .maybe_single()
        .execute()
    )

    if not result.data:
        raise HTTPException(
            status_code=404,
            detail="Skill record not found",
        )

    return {"skill": result.data}


@router.delete("/skills/{employee_skill_id}", status_code=204)
def delete_my_skill(
    employee_skill_id: str,
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    result = (
        user_supabase.table("employee_skills")
        .delete()
        .eq("employee_skill_id", employee_skill_id)
        .select("employee_skill_id")
        .execute()
    )

    if not result.data:
        raise HTTPException(
            status_code=404,
            detail="Skill record not found",
        )


@router.get("/available-skills")
def get_available_skills(
    current_user=Depends(get_current_user),
    user_supabase=Depends(get_user_supabase),
):
    result = (
        user_supabase.table("skills")
        .select("skill_id, skill_name, category, description")
        .order("skill_name")
        .execute()
    )

    return {"skills": result.data}
