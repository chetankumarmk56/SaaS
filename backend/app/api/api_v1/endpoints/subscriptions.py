import datetime
from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status, Response
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import delete

from app.api import deps
from app.db.models.subscription import Subscription as SubscriptionModel
from app.schemas.subscription import SubscriptionCreate, Subscription, SubscriptionUpdate

router = APIRouter()

@router.post("", response_model=Subscription)
async def create_subscription(
    *,
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
    subscription_in: SubscriptionCreate,
) -> Any:
    subscription = SubscriptionModel(
        user_id=current_user.id,
        tool_name=subscription_in.tool_name,
        price=subscription_in.price,
        billing_cycle=subscription_in.billing_cycle,
        category=subscription_in.category,
        renewal_date=subscription_in.renewal_date,
    )
    db.add(subscription)
    await db.commit()
    await db.refresh(subscription)
    return subscription

@router.get("", response_model=list[Subscription])
async def read_subscriptions(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(select(SubscriptionModel).where(SubscriptionModel.user_id == current_user.id))
    subscriptions = result.scalars().all()
    return subscriptions

@router.delete("/{subscription_id}", status_code=status.HTTP_200_OK)
async def delete_subscription(
    subscription_id: int,
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(select(SubscriptionModel).where(SubscriptionModel.id == subscription_id))
    subscription = result.scalars().first()
    if not subscription:
        raise HTTPException(status_code=404, detail="Subscription not found")
    if subscription.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this subscription")

    await db.execute(delete(SubscriptionModel).where(SubscriptionModel.id == subscription_id))
    await db.commit()
    return {"deleted": True}

@router.get("/analytics")
async def subscription_analytics(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(select(SubscriptionModel).where(SubscriptionModel.user_id == current_user.id))
    subscriptions = result.scalars().all() or []

    total_monthly_cost = 0
    total_yearly_cost = 0
    for s in subscriptions:
        price = s.price or 0
        cycle = (s.billing_cycle or "").lower()
        if cycle == "monthly":
            total_monthly_cost += price
            total_yearly_cost += price * 12
        elif cycle == "yearly":
            total_monthly_cost += price / 12
            total_yearly_cost += price
    number_of_tools = len({s.tool_name for s in subscriptions if s.tool_name})

    return {
        "total_monthly_cost": total_monthly_cost,
        "total_yearly_cost": total_yearly_cost,
        "number_of_tools": number_of_tools,
    }

@router.get("/insights")
async def subscription_insights(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(select(SubscriptionModel).where(SubscriptionModel.user_id == current_user.id))
    subscriptions = result.scalars().all() or []

    if not subscriptions:
        return {
            "most_expensive_tool": None,
            "top_category": None,
            "monthly_cost": 0,
            "yearly_cost": 0,
            "total_tools": 0,
            "recommendations": [],
        }

    most_expensive_sub = max(subscriptions, key=lambda s: (s.price or 0))
    most_expensive_tool = most_expensive_sub.tool_name if most_expensive_sub.tool_name else None

    category_totals = {}
    total_monthly_cost = 0
    total_yearly_cost = 0

    for sub in subscriptions:
        category = sub.category or "Uncategorized"
        category_totals[category] = category_totals.get(category, 0) + (sub.price or 0)
        cycle = (sub.billing_cycle or "").lower()
        if cycle == "monthly":
            total_monthly_cost += (sub.price or 0)
            total_yearly_cost += (sub.price or 0) * 12
        elif cycle == "yearly":
            total_monthly_cost += (sub.price or 0) / 12
            total_yearly_cost += (sub.price or 0)

    top_category = None
    if category_totals:
        top_category = max(category_totals.items(), key=lambda x: x[1])[0]

    recommendations = []
    if top_category and most_expensive_tool:
        recommendations = [
            f"You spend the most on {top_category} tools.",
            f"{most_expensive_tool} is your most expensive tool.",
            f"Your yearly SaaS spending is ${total_yearly_cost:.2f}.",
        ]

    return {
        "most_expensive_tool": most_expensive_tool,
        "top_category": top_category,
        "monthly_cost": total_monthly_cost,
        "yearly_cost": total_yearly_cost,
        "total_tools": len(subscriptions),
        "recommendations": recommendations,
    }

@router.get("/upcoming-renewals")
async def upcoming_renewals(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    now = datetime.datetime.utcnow()
    upcoming = now + datetime.timedelta(days=7)
    result = await db.execute(
        select(SubscriptionModel)
        .where(SubscriptionModel.user_id == current_user.id)
        .order_by(SubscriptionModel.renewal_date)
    )
    subscriptions = result.scalars().all() or []

    upcoming_list = []
    for sub in subscriptions:
        if sub.renewal_date and now <= sub.renewal_date <= upcoming:
            upcoming_list.append({
                "tool_name": sub.tool_name or "Unknown",
                "renewal_date": sub.renewal_date.isoformat(),
            })

    return upcoming_list

@router.get("/advisor")
async def subscription_advisor(
    db: AsyncSession = Depends(deps.get_db),
    current_user = Depends(deps.get_current_active_user),
) -> Any:
    result = await db.execute(select(SubscriptionModel).where(SubscriptionModel.user_id == current_user.id))
    subscriptions = result.scalars().all() or []

    monthly_cost = 0.0
    yearly_cost = 0.0
    category_spend: dict[str, float] = {}
    most_expensive_tool = None
    highest_price = 0.0

    for sub in subscriptions:
        price = sub.price or 0
        cycle = (sub.billing_cycle or "").lower()
        if cycle == "monthly":
            monthly_cost += price
            yearly_cost += price * 12
        elif cycle == "yearly":
            monthly_cost += price / 12
            yearly_cost += price
        else:
            monthly_cost += price
            yearly_cost += price * 12

        if sub.category:
            category_spend[sub.category] = category_spend.get(sub.category, 0) + price
        else:
            category_spend["Uncategorized"] = category_spend.get("Uncategorized", 0) + price

        if price > highest_price:
            highest_price = price
            most_expensive_tool = sub.tool_name

    top_category = None
    if category_spend:
        top_category = max(category_spend.items(), key=lambda x: x[1])[0]

    recommendations = []
    if monthly_cost > 100:
        recommendations.append("Your monthly SaaS spending is high; review expensive subscriptions.")
    if top_category:
        recommendations.append(f"{top_category} tools are your biggest spending category.")
    if most_expensive_tool:
        recommendations.append(f"{most_expensive_tool} is your most expensive subscription.")
    if yearly_cost > 1000:
        recommendations.append("Your yearly SaaS cost exceeds $1000. Consider reviewing unused tools.")

    # Consolidation suggestion for categories with >3 subscriptions
    category_count: dict[str, int] = {}
    for sub in subscriptions:
        cat = sub.category or "Uncategorized"
        category_count[cat] = category_count.get(cat, 0) + 1
    for cat, count in category_count.items():
        if count > 3:
            recommendations.append(f"You have {count} tools in {cat}; consider consolidating subscriptions.")

    return {
        "monthly_cost": round(monthly_cost, 2),
        "yearly_cost": round(yearly_cost, 2),
        "top_category": top_category,
        "most_expensive_tool": most_expensive_tool,
        "recommendations": recommendations,
    }

