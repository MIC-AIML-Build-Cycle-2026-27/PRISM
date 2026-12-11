from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter

from app.api.deps import require_group
from app.schemas import AiQueryRequest, AiQueryResponse, Message

router = APIRouter()


@router.post("/{group_id}/ai/query", response_model=AiQueryResponse)
def query_ai(group_id: str, payload: AiQueryRequest) -> AiQueryResponse:
    require_group(group_id)
    message = Message(
        id=f"ai-{uuid4().hex}",
        groupId=group_id,
        author="PRISM AI",
        body=(
            "This is a scaffold response. The real router will classify "
            f"'{payload.text}' into a tool call and return its result."
        ),
        time=datetime.now().strftime("%H:%M"),
        kind="text",
        isAi=True,
    )
    return AiQueryResponse(intent="mock", message=message)
