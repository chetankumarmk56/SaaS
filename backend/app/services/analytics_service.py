from typing import Any, Iterable


def calculate_monthly_cost(subscriptions: Iterable[Any]) -> float:
    monthly_cost = 0.0
    for s in subscriptions:
        price = float(s.price or 0)
        cycle = (s.billing_cycle or '').lower() if s.billing_cycle else ''
        if cycle == 'monthly':
            monthly_cost += price
        elif cycle == 'yearly':
            monthly_cost += price / 12
        else:
            monthly_cost += price
    return float(round(monthly_cost, 2))


def calculate_yearly_cost(subscriptions: Iterable[Any]) -> float:
    monthly = calculate_monthly_cost(subscriptions)
    yearly = monthly * 12
    return float(round(yearly, 2))


def calculate_category_breakdown(subscriptions: Iterable[Any]) -> list[dict[str, Any]]:
    category_totals: dict[str, float] = {}
    for s in subscriptions:
        if s.category and str(s.category).strip():
            category = str(s.category).strip()
        else:
            category = 'Uncategorized'
        price = float(s.price or 0)
        cycle = (s.billing_cycle or '').lower() if s.billing_cycle else ''
        if cycle == 'monthly':
            monthly_price = price
        elif cycle == 'yearly':
            monthly_price = price / 12
        else:
            monthly_price = price
        category_totals[category] = category_totals.get(category, 0.0) + monthly_price
    breakdown = [
        {"category": category, "monthly_cost": float(round(value, 2))}
        for category, value in sorted(category_totals.items(), key=lambda x: x[1], reverse=True)
    ]
    return breakdown


def get_most_expensive_tool(subscriptions: Iterable[Any]) -> dict[str, Any] | None:
    best = None
    highest = -1.0
    for s in subscriptions:
        price = float(s.price or 0)
        if price > highest:
            highest = price
            best = s
    if best is None:
        return None
    return {
        "tool_name": best.tool_name or "Unknown",
        "monthly_cost": float(round(calculate_monthly_cost([best]), 2)),
        "price": float(round(float(best.price or 0), 2)),
    }


def generate_insights(subscriptions: Iterable[Any]) -> list[str]:
    monthly_cost = calculate_monthly_cost(subscriptions)
    category_breakdown = calculate_category_breakdown(subscriptions)
    most_expensive = get_most_expensive_tool(subscriptions)
    insights: list[str] = []

    insights.append(f"Your SaaS spending is ${monthly_cost:.2f}/month.")
    if category_breakdown:
        top = category_breakdown[0]
        insights.append(f"{top['category']} tools are your biggest spending category.")
    if most_expensive:
        insights.append(f"Your most expensive tool is {most_expensive['tool_name']} (${most_expensive['monthly_cost']:.2f}/month).")
    if monthly_cost > 200:
        insights.append("Your monthly SaaS spending is above $200; consider reviewing your subscriptions.")

    if not insights:
        insights.append("Your SaaS spending is stable.")
    return insights


def calculate_monthly_spending(subscriptions: Iterable[Any]) -> float:
    """Calculate monthly spending from subscriptions, converting yearly to monthly.
    """
    monthly_total = 0.0
    for s in subscriptions:
        price = float(s.price or 0)
        cycle = (s.billing_cycle or '').lower() if s.billing_cycle else ''
        if cycle == 'yearly':
            monthly_total += price / 12
        else:
            monthly_total += price
    return float(round(monthly_total, 2))

