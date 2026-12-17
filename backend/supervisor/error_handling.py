
import logging

from enum import Enum
from typing import Any, Dict, Optional, List

from pydantic import BaseModel


# ==========================================
# LOGGING CONFIGURATION
# ==========================================

logger = logging.getLogger(__name__)


# ==========================================
# 1. AGENT EXECUTION STATUS
# ==========================================

class AgentStatus(str, Enum):

    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"
    PARTIAL = "partial"


# ==========================================
# 2. AGENT RESULT SCHEMA
# ==========================================

class AgentResult(BaseModel):

    agent_name: str
    status: AgentStatus

    data: Optional[Dict[str, Any]] = None
    error: Optional[str] = None

    retry_count: int = 0


# ==========================================
# 3. AGENT EXECUTION TRACKER
# ==========================================

class AgentExecutionTracker:

    def __init__(self):

        self.status: Dict[str, AgentResult] = {}

    def initialize(self, agent_names: List[str]):

        for name in agent_names:

            self.status[name] = AgentResult(
                agent_name=name,
                status=AgentStatus.PENDING
            )

    def update(
        self,
        agent_name: str,
        status: AgentStatus,
        data=None,
        error=None,
        retry_count=0
    ):

        self.status[agent_name] = AgentResult(
            agent_name=agent_name,
            status=status,
            data=data,
            error=error,
            retry_count=retry_count
        )

    def get_status(self):

        return {
            name: result.model_dump()
            for name, result in self.status.items()
        }


# ==========================================
# 4. CONFLICT DETECTOR
# ==========================================

class ConflictDetector:

    @staticmethod
    def normalize_signal(signal: Any) -> str:

        if not isinstance(signal, str):
            return "UNKNOWN"

        signal = signal.strip().upper().replace("_", " ")

        if any(word in signal for word in [
            "BULLISH",
            "BUY",
            "POSITIVE",
            "UPTREND",
            "UPWARD"
        ]):
            return "BULLISH"

        if any(word in signal for word in [
            "BEARISH",
            "SELL",
            "NEGATIVE",
            "DOWNTREND",
            "DOWNWARD"
        ]):
            return "BEARISH"

        if any(word in signal for word in [
            "NEUTRAL",
            "HOLD",
            "SIDEWAYS"
        ]):
            return "NEUTRAL"

        if "MIXED" in signal:
            return "MIXED"

        return "UNKNOWN"

    @staticmethod
    def detect(fundamental=None, technical=None, news=None):

        fundamental = fundamental or {}
        technical = technical or {}
        news = news or {}

        conflicts = []

        # Fundamental signal
        fundamental_signal = ConflictDetector.normalize_signal(
            fundamental.get("signal")
        )

        # Technical signals from your existing technical output
        technical_analysis = technical.get(
            "technical_analysis", {}
        )

        technical_signals = {}

        if isinstance(technical_analysis, dict):

            for field in [
                "price_trend",
                "ema_trend",
                "rsi_status",
                "macd_status"
            ]:

                signal = ConflictDetector.normalize_signal(
                    technical_analysis.get(field)
                )

                if signal in ["BULLISH", "BEARISH"]:
                    technical_signals[field] = signal

        # News sentiment
        news_signal = ConflictDetector.normalize_signal(
            news.get("overall_sentiment")
        )

        # Fundamental versus technical
        for field, technical_signal in technical_signals.items():

            if (
                fundamental_signal in ["BULLISH", "BEARISH"]
                and technical_signal != fundamental_signal
            ):

                conflicts.append({
                    "agents": ["fundamental", "technical"],
                    "fundamental_signal": fundamental_signal,
                    "technical_signal": technical_signal,
                    "technical_indicator": field,
                    "reason": (
                        "Fundamental and technical findings "
                        "indicate different market directions."
                    )
                })

        # Technical versus news
        for field, technical_signal in technical_signals.items():

            if (
                news_signal in ["BULLISH", "BEARISH"]
                and technical_signal != news_signal
            ):

                conflicts.append({
                    "agents": ["technical", "news"],
                    "technical_signal": technical_signal,
                    "news_signal": news_signal,
                    "technical_indicator": field,
                    "reason": (
                        "Technical indicators and news sentiment "
                        "indicate different market directions."
                    )
                })

        return {
            "conflict_detected": bool(conflicts),
            "conflict_count": len(conflicts),
            "conflicts": conflicts,
            "fundamental_signal": fundamental_signal,
            "technical_signals": technical_signals,
            "news_signal": news_signal
        }


# ==========================================
# 5. MISSING INFORMATION HANDLER
# ==========================================

class MissingInformationHandler:

    @staticmethod
    def validate_agent_output(agent_name: str, output):

        if output is None:

            return {
                "agent_name": agent_name,
                "available": False,
                "status": "missing",
                "data": None,
                "message": f"{agent_name} output is unavailable."
            }

        if not isinstance(output, dict):

            return {
                "agent_name": agent_name,
                "available": False,
                "status": "invalid",
                "data": None,
                "message": "Invalid agent output format."
            }

        if not output:

            return {
                "agent_name": agent_name,
                "available": False,
                "status": "missing",
                "data": None,
                "message": "Agent returned empty information."
            }

        return {
            "agent_name": agent_name,
            "available": True,
            "status": "available",
            "data": output,
            "message": None
        }

    @staticmethod
    def get_safe_data(output):

        if output is None or not isinstance(output, dict):

            return {
                "data": None,
                "is_complete": False
            }

        return {
            "data": output,
            "is_complete": bool(output)
        }


# ==========================================
# 6. CONSOLIDATED EXECUTION REPORT
# ==========================================

def generate_execution_report(
    tracker: AgentExecutionTracker,
    results: Dict[str, Any]
):

    agent_names = [
        "fundamental",
        "technical",
        "news",
        "risk"
    ]

    missing_information = {}

    for agent_name in agent_names:

        missing_information[agent_name] = (
            MissingInformationHandler.validate_agent_output(
                agent_name,
                results.get(agent_name)
            )
        )

    conflict_report = ConflictDetector.detect(
        fundamental=results.get("fundamental"),
        technical=results.get("technical"),
        news=results.get("news")
    )

    return {
        "agent_execution_status": tracker.get_status(),
        "conflict_analysis": conflict_report,
        "missing_information": missing_information
    }
