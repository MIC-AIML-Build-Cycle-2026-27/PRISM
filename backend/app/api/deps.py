from fastapi import HTTPException, status

from app.mock_store import MOCK_GROUPS


def require_group(group_id: str) -> None:
    if not any(group.id == group_id for group in MOCK_GROUPS):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Group '{group_id}' not found",
        )
