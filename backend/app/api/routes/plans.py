from fastapi import APIRouter

from app.api.deps import require_group
from app.mock_store import MOCK_PLAN_ITEMS
from app.schemas import PlanItem

router = APIRouter()


@router.get("/{group_id}/plan-items", response_model=list[PlanItem])
def list_plan_items(group_id: str) -> list[PlanItem]:
    require_group(group_id)
    return MOCK_PLAN_ITEMS.get(group_id, [])
