from fastapi import APIRouter

from app.api.deps import require_group
from app.schemas import ActionResponse, VoteRequest

router = APIRouter()


@router.post("/{group_id}/polls/{poll_id}/vote", response_model=ActionResponse)
def vote_poll(group_id: str, poll_id: str, payload: VoteRequest) -> ActionResponse:
    require_group(group_id)
    return ActionResponse(ok=True)
