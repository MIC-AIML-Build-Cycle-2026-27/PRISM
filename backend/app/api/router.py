from fastapi import APIRouter

from app.api.routes import ai, groups, health, messages, plans, polls, splits

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(groups.router, prefix="/groups", tags=["groups"])
api_router.include_router(messages.router, prefix="/groups", tags=["messages"])
api_router.include_router(plans.router, prefix="/groups", tags=["plans"])
api_router.include_router(ai.router, prefix="/groups", tags=["ai"])
api_router.include_router(polls.router, prefix="/groups", tags=["polls"])
api_router.include_router(splits.router, prefix="/groups", tags=["splits"])
