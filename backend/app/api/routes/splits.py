from fastapi import APIRouter

from app.api.deps import require_group
from app.schemas import ActionResponse

router = APIRouter()


@router.post(
    "/{group_id}/splits/{split_id}/shares/{share_id}/pay",
    response_model=ActionResponse,
)
def pay_share(group_id: str, split_id: str, share_id: str) -> ActionResponse:
    require_group(group_id)
    return ActionResponse(ok=True)
