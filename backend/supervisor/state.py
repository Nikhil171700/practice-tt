
from typing import TypedDict, Any


class ResearchState(TypedDict, total=False):

    # Company information
    company_name: str
    symbol: str
    market: str
    period: str

    # Results from four agents
    fundamental_result: Any
    technical_result: Any
    news_result: Any
    risk_result: Any

    # Execution status of each agent
    fundamental_status: str
    technical_status: str
    news_status: str
    risk_status: str

    # Errors from agents
    errors: dict

    # Consolidated output
    final_result: dict
