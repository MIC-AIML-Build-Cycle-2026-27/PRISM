from typing import Literal

from pydantic import BaseModel, Field

PlanStatus = Literal["planned", "planning", "unplanned"]
MessageKind = Literal["text", "system", "poll", "split"]


class Group(BaseModel):
    id: str
    name: str
    city: str
    dates: str
    members: int
    lastMessage: str
    unread: int | None = None
    accent: str


class PollOption(BaseModel):
    id: str
    label: str
    price: str
    tag: str | None = None


class Poll(BaseModel):
    id: str
    title: str
    subtitle: str | None = None
    options: list[PollOption]
    pinned: bool = False


class SplitShare(BaseModel):
    name: str
    amount: str
    paid: bool = False


class Split(BaseModel):
    id: str
    title: str
    total: str
    paidBy: str
    shares: list[SplitShare]


class Message(BaseModel):
    id: str
    groupId: str
    author: str
    body: str
    time: str
    kind: MessageKind
    isMine: bool | None = None
    isAi: bool | None = None
    poll: Poll | None = None
    split: Split | None = None


class PlanItem(BaseModel):
    id: str
    title: str
    meta: str
    day: str
    category: str
    status: PlanStatus
    price: str | None = None


class PlanNode(BaseModel):
    id: str
    name: str
    time: str
    category: str
    note: str | None = None


class SendMessageRequest(BaseModel):
    body: str = Field(min_length=1, max_length=4000)


class AiQueryRequest(BaseModel):
    text: str = Field(min_length=1, max_length=4000)


class AiQueryResponse(BaseModel):
    intent: str
    message: Message


class VoteRequest(BaseModel):
    optionId: str | None = None


class ActionResponse(BaseModel):
    ok: bool
