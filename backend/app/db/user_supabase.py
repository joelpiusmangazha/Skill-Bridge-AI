from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from supabase import create_client

from app.core.auth import get_current_user
from app.db.supabase_client import SUPABASE_URL, SUPABASE_KEY

bearer_scheme = HTTPBearer()


def get_user_supabase(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
    current_user=Depends(get_current_user),
):
    user_client = create_client(SUPABASE_URL, SUPABASE_KEY)
    user_client.postgrest.auth(credentials.credentials)
    return user_client
