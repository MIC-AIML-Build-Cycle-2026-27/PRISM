from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter, HTTPException, status

from app.api.deps import require_group
from app.mock_store import MOCK_MESSAGES
from app.schemas import Message, SendMessageRequest

router = APIRouter()


@router.get("/{group_id}/messages", response_model=list[Message])
def list_messages(group_id: str) -> list[Message]:
    require_group(group_id)
    return MOCK_MESSAGES.get(group_id, [])


@router.post(
    "/{group_id}/messages",
    response_model=Message,
    status_code=status.HTTP_201_CREATED,
)
def send_message(group_id: str, payload: SendMessageRequest) -> Message:
    require_group(group_id)
    message = Message(
        id=f"msg-{uuid4().hex}",
        groupId=group_id,
        author="You",
        body=payload.body,
        time=datetime.now().strftime("%H:%M"),
        kind="text",
        isMine=True,
    )
    MOCK_MESSAGES.setdefault(group_id, []).append(message)
    return message


@router.delete("/{group_id}/messages/{message_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_message(group_id: str, message_id: str) -> None:
    require_group(group_id)
    messages = MOCK_MESSAGES.get(group_id, [])
    if not any(message.id == message_id for message in messages):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Message '{message_id}' not found",
        )
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Message deletion is not implemented yet",
    )
