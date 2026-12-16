
# ==========================================
# IMPORTS
# ==========================================

from .state import ResearchState

# Fundamental Agent
from agents.fundamental_agent.fundamental_service import (
    FundamentalAnalysisAgent
)

# Technical Agent
from technical_stock_data import (
    get_historical_stock_data as get_technical_historical_data
)

from technical_indicators import (
    calculate_technical_indicators,
    interpret_technical_indicators
)

# News Agent
from agents.news_agent.marketaux_service import fetch_stock_news
from agents.news_agent.gemini_service import analyze_news

# Risk Agent
from agents.risk_agent.analysis import analyze_stock_risk
from agents.risk_agent.explainer import explain_risk_report

from stock_data import (
    get_historical_stock_data as get_risk_historical_data
)

from company_financials import get_company_financial_information

from pydantic import ValidationError
from schemas.risk_schema import RiskAnalysisResponse
from schemas.fundamental_schema import FundamentalAnalysisResponse
from schemas.technical_schema import TechnicalAgentResponse


# ==========================================
# INITIALIZE FUNDAMENTAL AGENT
# ==========================================

fundamental_agent = FundamentalAnalysisAgent()


# ==========================================
# 1. FUNDAMENTAL AGENT NODE
# ==========================================

def fundamental_node(state: ResearchState):

    attempts = state.get("fundamental_attempts", 0) + 1

    try:

        result = fundamental_agent.analyse(
            symbol=state["symbol"]
        )

        return {
            "fundamental_result": result,
            "fundamental_status": "completed",
            "fundamental_error": "",
            "fundamental_attempts": attempts
        }

    except Exception as e:

        return {
            "fundamental_status": "failed",
            "fundamental_error": str(e),
            "fundamental_attempts": attempts
        }


# ==========================================
# 2. TECHNICAL AGENT NODE
# ==========================================

def technical_node(state: ResearchState):

    attempts = state.get("technical_attempts", 0) + 1

    try:

        symbol = state["symbol"]
        period = state.get("period", "1y")

        # Fetch historical stock data
        historical_data = get_technical_historical_data(
            symbol,
            period
        )

        if historical_data is None or historical_data.empty:
            raise ValueError(
                "No historical stock data available."
            )

        # Calculate technical indicators
        calculated_data = calculate_technical_indicators(
            historical_data
        )

        # Interpret technical indicators
        analysis = interpret_technical_indicators(
            calculated_data,
            symbol
        )

        result = {
            "success": True,
            "ticker": symbol,
            "period": period,
            "total_records": len(calculated_data),
            "technical_analysis": analysis.model_dump(),
            "historical_data": (
                calculated_data.astype(object)
                .where(calculated_data.notna(), None)
                .to_dict(orient="records")
            )
        }

        return {
            "technical_result": result,
            "technical_status": "completed",
            "technical_error": "",
            "technical_attempts": attempts
        }

    except Exception as e:

        return {
            "technical_status": "failed",
            "technical_error": str(e),
            "technical_attempts": attempts
        }


# ==========================================
# 3. NEWS AND SENTIMENT AGENT NODE
# ==========================================

async def news_node(state: ResearchState):

    attempts = state.get("news_attempts", 0) + 1

    try:

        symbol = state["symbol"]

        market = state.get("market", "india").lower()

        country = {
            "india": "in",
            "us": "us"
        }.get(market, market)

        # Fetch news articles
        articles = await fetch_stock_news(
            symbol=symbol,
            country=country,
            limit=10
        )

        # Analyze news articles
        result = await analyze_news(
            symbol=symbol,
            articles=articles
        )

        return {
            "news_result": result,
            "news_status": "completed",
            "news_error": "",
            "news_attempts": attempts
        }

    except Exception as e:

        return {
            "news_status": "failed",
            "news_error": str(e),
            "news_attempts": attempts
        }


# ==========================================
# 4. RISK ANALYSIS AGENT NODE
# ==========================================

def risk_node(state: ResearchState):

    attempts = state.get("risk_attempts", 0) + 1

    try:

        symbol = state["symbol"]
        period = state.get("period", "1y")

        # Fetch historical stock data
        historical_result = get_risk_historical_data(
            symbol,
            period
        )

        if (
            not historical_result
            or historical_result.get("data") is None
        ):
            raise ValueError(
                "Historical stock data is unavailable."
            )

        historical_data = historical_result["data"]

        if historical_data.empty:
            raise ValueError(
                "No historical stock records were found."
            )

        # Fetch company financial information
        company_profile = None
        financial_information = None

        try:

            financial_result = get_company_financial_information(
                symbol
            )

            if financial_result and financial_result.get("success"):

                financial_information = financial_result

                profile_result = financial_result.get(
                    "company_profile", {}
                )

                if profile_result.get("success"):
                    company_profile = profile_result.get("data")

        except Exception as financial_error:

            print(
                f"Financial data unavailable for {symbol}: "
                f"{financial_error}"
            )

        # Perform risk analysis
        risk_report = analyze_stock_risk(
            symbol=symbol,
            period=period,
            historical_data=historical_data,
            company_profile=company_profile,
            financial_information=financial_information
        )

        # Explain risk report
        interpretation = explain_risk_report(
            risk_report
        )

        # Merge Python analysis and interpretation
        risk_report.update(interpretation)

        # Validate final risk report
        validated_report = RiskAnalysisResponse.model_validate(
            risk_report
        )

        return {
            "risk_result": {
                "success": True,
                "risk_report": validated_report.model_dump()
            },
            "risk_status": "completed",
            "risk_error": "",
            "risk_attempts": attempts
        }

    except Exception as e:

        return {
            "risk_status": "failed",
            "risk_error": str(e),
            "risk_attempts": attempts
        }


# ==========================================
# 5. CLASSIFY MARKET SIGNALS
# ==========================================

def classify_signal(value):
    """Classify a text-based market signal."""

    if not isinstance(value, str):
        return "unknown"

    text = value.lower().replace("_", " ").strip()

    bullish_words = [
        "bullish",
        "positive",
        "uptrend",
        "upward",
        "buy signal",
        "strong buy"
    ]

    bearish_words = [
        "bearish",
        "negative",
        "downtrend",
        "downward",
        "sell signal",
        "strong sell"
    ]

    if any(word in text for word in bullish_words):
        return "bullish"

    if any(word in text for word in bearish_words):
        return "bearish"

    if any(word in text for word in ["neutral", "sideways"]):
        return "neutral"

    if "mixed" in text:
        return "mixed"

    return "unknown"


# ==========================================
# 6. VALIDATE AGENT OUTPUTS
# ==========================================

def validate_agent_outputs(results, statuses):

    validation = {}

    # Fundamental Agent
    agent = "fundamental"
    result = results.get(agent)

    if statuses.get(agent) != "completed":
        validation[agent] = {
            "valid": False,
            "reason": "Agent did not complete successfully."
        }
    elif not isinstance(result, dict):
        validation[agent] = {
            "valid": False,
            "reason": "Output must be a dictionary."
        }
    else:
        try:
            validated_result = FundamentalAnalysisResponse.model_validate(result)

            if not validated_result.metrics:
                raise ValueError("Fundamental metrics cannot be empty.")

            if not validated_result.report.strip():
                raise ValueError("Fundamental report cannot be empty.")

            validation[agent] = {
                "valid": True,
                "reason": "Fundamental output passed Pydantic validation."
            }
        except (ValidationError, ValueError) as e:
            validation[agent] = {
                "valid": False,
                "reason": str(e)
            }

    # Technical Agent
    agent = "technical"
    result = results.get(agent)

    if statuses.get(agent) != "completed":
        validation[agent] = {
            "valid": False,
            "reason": "Agent did not complete successfully."
        }
    elif not isinstance(result, dict):
        validation[agent] = {
            "valid": False,
            "reason": "Output must be a dictionary."
        }
    else:
        try:
            TechnicalAgentResponse.model_validate(result)
            validation[agent] = {
                "valid": True,
                "reason": "Technical output passed Pydantic validation."
            }
        except ValidationError as e:
            validation[agent] = {
                "valid": False,
                "reason": str(e)
            }

    # News and Risk Agents
    required_fields = {
        "news": ["overall_sentiment", "summary"],
        "risk": ["risk_report"]
    }

    for agent, fields in required_fields.items():
        result = results.get(agent)

        if statuses.get(agent) != "completed":
            validation[agent] = {
                "valid": False,
                "reason": "Agent did not complete successfully."
            }
        elif not isinstance(result, dict):
            validation[agent] = {
                "valid": False,
                "reason": "Output must be a dictionary."
            }
        else:
            missing = [
                field for field in fields
                if field not in result or result[field] is None
            ]
            validation[agent] = {
                "valid": not missing,
                "reason": (
                    "Missing required fields: " + ", ".join(missing)
                    if missing else "Required output fields are present."
                )
            }

    return validation


# ==========================================
# 7. SUPERVISOR NODE
# ==========================================

def supervisor_node(state: ResearchState):

    # ----------------------------------
    # Collect all agent results
    # ----------------------------------

    results = {
        "fundamental": state.get("fundamental_result"),
        "technical": state.get("technical_result"),
        "news": state.get("news_result"),
        "risk": state.get("risk_result")
    }

    # ----------------------------------
    # Collect agent statuses
    # ----------------------------------

    statuses = {
        "fundamental": state.get(
            "fundamental_status", "not_started"
        ),
        "technical": state.get(
            "technical_status", "not_started"
        ),
        "news": state.get(
            "news_status", "not_started"
        ),
        "risk": state.get(
            "risk_status", "not_started"
        )
    }

    # ----------------------------------
    # Collect agent errors
    # ----------------------------------

    errors = {
        "fundamental": state.get("fundamental_error"),
        "technical": state.get("technical_error"),
        "news": state.get("news_error"),
        "risk": state.get("risk_error")
    }

    # ----------------------------------
    # Collect retry attempts
    # ----------------------------------

    attempts = {
        "fundamental": state.get("fundamental_attempts", 0),
        "technical": state.get("technical_attempts", 0),
        "news": state.get("news_attempts", 0),
        "risk": state.get("risk_attempts", 0)
    }

    # ----------------------------------
    # Identify completed and failed agents
    # ----------------------------------

    completed_agents = [
        agent
        for agent, status in statuses.items()
        if status == "completed"
    ]

    failed_agents = [
        agent
        for agent, status in statuses.items()
        if status == "failed"
    ]

    # ----------------------------------
    # Validate agent outputs
    # ----------------------------------

    output_validation = validate_agent_outputs(
        results,
        statuses
    )

    # ----------------------------------
    # Extract technical signals
    # ----------------------------------

    technical_result = results.get("technical") or {}

    technical_analysis = technical_result.get(
        "technical_analysis", {}
    )

    technical_signals = {}

    for field in [
        "price_trend",
        "ema_trend",
        "rsi_status",
        "macd_status"
    ]:

        value = technical_analysis.get(field)

        if value is not None:

            technical_signals[field] = {
                "value": value,
                "direction": classify_signal(str(value))
            }

    # ----------------------------------
    # Extract news sentiment
    # ----------------------------------

    news_result = results.get("news") or {}

    news_sentiment = news_result.get("overall_sentiment")

    news_direction = (
        classify_signal(str(news_sentiment))
        if news_sentiment is not None
        else "unknown"
    )

    # ----------------------------------
    # Detect conflicts
    # ----------------------------------

    conflicts = []

    for field, signal in technical_signals.items():

        technical_direction = signal["direction"]

        if (
            technical_direction in ["bullish", "bearish"]
            and news_direction in ["bullish", "bearish"]
            and technical_direction != news_direction
        ):

            conflicts.append({
                "agents": ["technical", "news"],
                "technical_signal": technical_direction,
                "news_signal": news_direction,
                "reason": (
                    f"Technical {field} indicates "
                    f"{technical_direction}, while news sentiment "
                    f"is {news_direction}."
                )
            })

    # ----------------------------------
    # Include risk agent findings
    # ----------------------------------

    risk_result = results.get("risk") or {}

    risk_report = risk_result.get("risk_report") or {}

    existing_risk_findings = risk_report.get(
        "conflicting_findings", []
    )

    # ----------------------------------
    # Determine overall status
    # ----------------------------------

    if (
        not failed_agents
        and all(
            item["valid"]
            for item in output_validation.values()
        )
    ):
        overall_status = "completed"

    else:
        overall_status = "partial"

    # ----------------------------------
    # Build final consolidated result
    # ----------------------------------

    final_result = {

        "company_name": state.get("company_name"),
        "symbol": state.get("symbol"),
        "market": state.get("market"),

        "agent_results": results,

        "agent_status": statuses,
        "completed_agents": completed_agents,
        "failed_agents": failed_agents,
        "errors": errors,

        "agent_attempts": attempts,

        "output_validation": output_validation,

        "technical_signals": technical_signals,
        "news_sentiment": news_sentiment,

        "cross_agent_conflicts": conflicts,

        "risk_agent_conflicting_findings": (
            existing_risk_findings
        ),

        "overall_status": overall_status
    }

    return {
        "final_result": final_result
    }
