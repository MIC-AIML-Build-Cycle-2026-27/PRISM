from fastapi import APIRouter, HTTPException, status

from app.api.deps import require_group
from app.mock_store import MOCK_GROUPS
from app.schemas import Group

router = APIRouter()


@router.get("", response_model=list[Group])
def list_groups() -> list[Group]:
    return MOCK_GROUPS


@router.get("/{group_id}", response_model=Group)
def get_group(group_id: str) -> Group:
    require_group(group_id)
    return next(group for group in MOCK_GROUPS if group.id == group_id)


@router.delete("/{group_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_group(group_id: str) -> None:
    require_group(group_id)
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Group deletion is not implemented yet",
    )
