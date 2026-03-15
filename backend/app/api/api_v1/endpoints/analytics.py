import datetime
from typing import Any
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.api import deps
from app.db.models.subscription import Subscription as SubscriptionModel
from app.db.models.spending_history import SpendingHistory
from app.services.analytics_service import (
    calculate_category_breakdown,
    calculate_monthly_cost,
    calculate_monthly_spending,
    calculate_yearly_cost,
    generate_insights,
    get_most_expensive_tool,
)

router = APIRouter()

@router.get('/insights')
async def get_analytics_insights(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(select(SubscriptionModel).where(SubscriptionModel.user_id == current_user.id))
    subscriptions = result.scalars().all() or []

    monthly_cost = calculate_monthly_cost(subscriptions)
    yearly_cost = calculate_yearly_cost(subscriptions)
    category_breakdown = calculate_category_breakdown(subscriptions)
    most_expensive = get_most_expensive_tool(subscriptions)
    insights = generate_insights(subscriptions)

    # Save monthly spending to history as current month/year
    monthly_spending = calculate_monthly_spending(subscriptions)
    now = datetime.datetime.utcnow()
    current_month = now.month
    current_year = now.year

    existing_history = await db.execute(
        select(SpendingHistory)
        .where(SpendingHistory.user_id == current_user.id)
        .where(SpendingHistory.month == current_month)
        .where(SpendingHistory.year == current_year)
    )
    existing = existing_history.scalars().first()
    if existing:
        existing.total_cost = monthly_spending
    else:
        new_history = SpendingHistory(
            user_id=current_user.id,
            month=current_month,
            year=current_year,
            total_cost=monthly_spending,
        )
        db.add(new_history)
    await db.commit()

    return {
        'monthly_cost': float(monthly_cost),
        'yearly_cost': float(yearly_cost),
        'most_expensive_tool': most_expensive['tool_name'] if most_expensive else None,
        'category_breakdown': category_breakdown,
        'total_tools': len(subscriptions),
        'insights': insights,
    }


@router.get('/spending-trend')
async def get_spending_trend(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(
        select(SpendingHistory)
        .where(SpendingHistory.user_id == current_user.id)
        .order_by(SpendingHistory.year, SpendingHistory.month)
    )
    history = result.scalars().all() or []

    month_names = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ]

    return [
        {
            'month': month_names[item.month - 1] if 1 <= item.month <= 12 else f"{item.month}",
            'cost': float(round(item.total_cost or 0.0, 2)),
        }
        for item in history
    ]

