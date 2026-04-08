"""
=============================================================
 WAR ROOM SIMULATION  — AI Multi-Agent Decision System
 Tools: analyze_metrics(), summarize_feedback(), detect_anomalies()
 Agents: DataAnalyst → Marketing → PM → Engineering → Risk → Coordinator
 LLM: Groq (llama-3.1-8b-instant)
=============================================================
"""

import json
import random
import os
import sys
from datetime import datetime

# ── Groq client (optional – graceful fallback if not installed)
try:
    from groq import Groq
    GROQ_AVAILABLE = True
except ImportError:
    GROQ_AVAILABLE = False

# ── Rich terminal UI (optional – graceful fallback)
try:
    from rich.console import Console
    from rich.panel import Panel
    from rich.table import Table
    from rich.syntax import Syntax
    from rich import box
    console = Console()
    RICH = True
except ImportError:
    RICH = False
    class console:
        @staticmethod
        def print(msg, **kw):
            import re
            clean = re.sub(r'\[.*?\]', '', str(msg))
            print(clean)


# ─────────────────────────────────────────────────────────────
# CONFIGURATION
# ─────────────────────────────────────────────────────────────
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
GROQ_MODEL   = "llama-3.1-8b-instant"


# ─────────────────────────────────────────────────────────────
# MOCK DATA
# ─────────────────────────────────────────────────────────────
metrics = {
    "crash_rate":      [2.0, 2.2, 2.5, 3.8, 4.5, 5.2, 6.0],
    "dau":             [1200, 1300, 1400, 1350, 1100, 950, 900],
    "retention_d1":   [42, 44, 43, 39, 36, 32, 30],
    "retention_d7":   [28, 29, 28, 26, 24, 21, 19],
    "latency_p95":    [200, 210, 220, 260, 300, 350, 400],
    "conversion_rate":[10, 11, 12, 11, 9, 8, 7],
    "support_tickets":[50, 55, 60, 80, 120, 150, 180],
    "churn":          [2.1, 2.0, 2.1, 2.2, 2.5, 3.0, 3.5],
}

feedback = [
    "App crashes frequently after update",
    "New feature is cool but buggy",
    "Performance improved slightly",
    "Very frustrating experience",
    "Love the UI but crashes too much",
    "Checkout failed twice",
    "Lag is noticeable now",
    "App freezes sometimes",
    "Great concept but poor execution",
    "Too many bugs",
    "Payment not working",
    "Customer support is slow",
    "Happy with new UI",
    "Feature is confusing",
    "Crashes during login",
    "Works fine for me",
    "Slow loading times",
    "Errors while making payment",
    "Keeps logging me out",
    "App feels unstable",
]

release_notes = """
Feature: PurpleMerit v2.4 — New Payment System & Real-time Reporting Dashboard
Changes:
  - Migrated payment flow to new provider (Stripe v3)
  - Introduced real-time analytics dashboard with live metric streaming
  - Deprecated legacy /v1/export API endpoints
Known Issues:
  - Android devices (API 29 and below) experiencing intermittent crashes on checkout
  - High memory usage when rendering datasets > 5000 rows
  - P95 latency elevated during initial database index warming period
Rollout Status: 40% traffic on new payment system; 100% on dashboard
"""


# ─────────────────────────────────────────────────────────────
# TRACE LOGGER
# ─────────────────────────────────────────────────────────────
trace_log = []

def log(agent: str, message: str, tool: str = None):
    ts = datetime.now().strftime("%H:%M:%S")
    entry = {"timestamp": ts, "agent": agent, "message": message}
    if tool:
        entry["tool_called"] = tool
    trace_log.append(entry)

    # Print with Rich if available
    tag = f"[bold yellow][{agent}][/bold yellow]"
    tool_tag = f" [dim]→ tool: [cyan]{tool}()[/cyan][/dim]" if tool else ""
    console.print(f"  {tag} {message}{tool_tag}")


# ─────────────────────────────────────────────────────────────
# TOOL DEFINITIONS  (Real callable functions)
# ─────────────────────────────────────────────────────────────
def analyze_metrics(metrics: dict) -> dict:
    """Tool: Compute key metric deltas from 8-series time-series data."""
    result = {
        "crash_increase":    round(metrics["crash_rate"][-1]      - metrics["crash_rate"][0],   2),
        "dau_drop":          metrics["dau"][0]                     - metrics["dau"][-1],
        "latency_spike":     metrics["latency_p95"][-1]            - metrics["latency_p95"][0],
        "conversion_drop":   metrics["conversion_rate"][0]         - metrics["conversion_rate"][-1],
        "retention_d1_drop": metrics["retention_d1"][0]            - metrics["retention_d1"][-1],
        "retention_d7_drop": metrics["retention_d7"][0]            - metrics["retention_d7"][-1],
        "churn_increase":    round(metrics["churn"][-1]            - metrics["churn"][0],         2),
        "ticket_surge":      metrics["support_tickets"][-1]        - metrics["support_tickets"][0],
        "summary":           "Crashes ↑  |  DAU ↓  |  Latency ↑  |  Retention D1↓ D7↓  |  Churn ↑  |  Conversion ↓",
    }
    return result


def summarize_feedback(feedback: list) -> dict:
    """Tool: Classify user feedback by sentiment keyword matching."""
    negative_kw  = ["crash", "bug", "error", "slow", "frustrat", "fail", "freeze", "unstable", "lag"]
    positive_kw  = ["great", "love", "happy", "better", "modern", "cool"]

    negative = [f for f in feedback if any(k in f.lower() for k in negative_kw)]
    positive = [f for f in feedback if any(k in f.lower() for k in positive_kw)]

    top_neg = random.sample(negative, min(3, len(negative)))

    return {
        "total":          len(feedback),
        "negative_count": len(negative),
        "positive_count": len(positive),
        "negative_pct":   round(len(negative) / len(feedback) * 100, 1),
        "top_negative":   top_neg,
        "summary":        f"{len(negative)}/{len(feedback)} feedbacks are negative ({round(len(negative)/len(feedback)*100,1)}%)",
    }


def detect_anomalies(metrics: dict) -> list:
    """Tool: Flag metric values that breach predefined thresholds."""
    anomalies = []
    if metrics["crash_rate"][-1] > 5.0:
        anomalies.append("CRITICAL: Crash rate exceeds 5% threshold")
    if metrics["latency_p95"][-1] > 350:
        anomalies.append("HIGH: P95 latency exceeds 350ms SLA")
    if metrics["support_tickets"][-1] > 150:
        anomalies.append("HIGH: Support ticket volume surge (>150)")
    if metrics["dau"][-1] < metrics["dau"][0] * 0.8:
        anomalies.append("HIGH: DAU dropped below 80% of baseline")
    if metrics["retention_d7"][-1] < metrics["retention_d7"][0] * 0.75:
        anomalies.append("MEDIUM: D7 retention dropped >25% from baseline")
    if metrics["churn"][-1] > metrics["churn"][0] * 1.5:
        anomalies.append("MEDIUM: Churn rate increased >50% from baseline")
    return anomalies


# ─────────────────────────────────────────────────────────────
# GROQ LLM HELPER
# ─────────────────────────────────────────────────────────────
_groq_client = None

def get_groq():
    global _groq_client
    if _groq_client is None and GROQ_AVAILABLE:
        _groq_client = Groq(api_key=GROQ_API_KEY)
    return _groq_client


def llm_reason(system: str, user: str, fallback: str) -> str:
    """Call Groq LLM; return fallback string on any error."""
    client = get_groq()
    if client is None:
        return fallback
    try:
        resp = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {"role": "system", "content": system},
                {"role": "user",   "content": user},
            ],
            temperature=0.2,
            max_tokens=512,
        )
        return resp.choices[0].message.content.strip()
    except Exception as e:
        return f"{fallback}  [Groq unavailable: {e}]"


# ─────────────────────────────────────────────────────────────
# AGENTS
# ─────────────────────────────────────────────────────────────

class DataAnalystAgent:
    name = "Data Analyst"

    def run(self, metrics: dict) -> dict:
        log(self.name, "Starting metric analysis pipeline")
        log(self.name, "Calling analyze_metrics()", tool="analyze_metrics")
        metric_insights = analyze_metrics(metrics)

        log(self.name, "Calling detect_anomalies()", tool="detect_anomalies")
        anomalies = detect_anomalies(metrics)

        summary = llm_reason(
            system="You are an expert data analyst. Summarize the health implications of the given metrics in 2 sentences.",
            user=f"Metrics insights: {json.dumps(metric_insights)}\nAnomalies: {anomalies}",
            fallback=metric_insights["summary"],
        )
        log(self.name, f"Analysis complete → {len(anomalies)} anomaly(ies) flagged")
        return {"insights": metric_insights, "anomalies": anomalies, "llm_summary": summary}


class MarketingAgent:
    name = "Marketing"

    def run(self, feedback: list) -> dict:
        log(self.name, "Starting user feedback analysis")
        log(self.name, "Calling summarize_feedback()", tool="summarize_feedback")
        fb_insights = summarize_feedback(feedback)

        summary = llm_reason(
            system="You are a User Experience analyst. Summarize the chief user pain points from these insights in 2 sentences.",
            user=f"Feedback insights: {json.dumps(fb_insights)}",
            fallback=fb_insights["summary"],
        )
        log(self.name, f"Feedback analyzed → {fb_insights['negative_pct']}% negative sentiment")
        return {"feedback_insights": fb_insights, "llm_summary": summary}


class PMAgent:
    name = "Product Manager"

    def run(self, data_out: dict, mkt_out: dict) -> dict:
        insights  = data_out["insights"]
        fb        = mkt_out["feedback_insights"]

        # Rule-based impact scoring
        score = 0
        if insights["crash_increase"] > 3:    score += 3
        if insights["dau_drop"]       > 300:  score += 2
        if fb["negative_pct"]         > 50:   score += 2
        if len(data_out["anomalies"]) >= 3:   score += 3

        impact = "Severe" if score >= 7 else "Moderate" if score >= 4 else "Low"

        summary = llm_reason(
            system="You are a Product Manager. Assess user impact and recommend next steps for the product team in 2 sentences.",
            user=f"Impact score: {score}/10. Data view: {data_out['llm_summary']}. Marketing view: {mkt_out['llm_summary']}",
            fallback=f"{impact} user impact detected (score {score}/10). Immediate review required.",
        )
        log(self.name, f"Impact assessment → {impact} (score {score}/10)")
        return {"impact_level": impact, "impact_score": score, "llm_summary": summary}


class EngineeringAgent:
    name = "Engineering"

    def run(self, data_out: dict) -> dict:
        anomalies = data_out["anomalies"]
        status = "Critical instability" if any("CRITICAL" in a for a in anomalies) else \
                 "Degraded performance" if anomalies else "Stable"

        summary = llm_reason(
            system="You are an Engineering Lead. Propose 2-3 immediate technical mitigations based on the anomalies.",
            user=f"System status: {status}. Anomalies: {anomalies}",
            fallback=f"{status}. Deploy hotfix for crash, scale backend to reduce latency.",
        )
        log(self.name, f"System health → {status} | {len(anomalies)} anomaly(ies)")
        return {"system_status": status, "llm_summary": summary}


class RiskAgent:
    name = "Risk"

    def run(self, data_out: dict, pm_out: dict, eng_out: dict) -> dict:
        anomalies = data_out["anomalies"]
        impact    = pm_out["impact_level"]
        status    = eng_out["system_status"]

        # Risk matrix logic
        if "Critical" in status or impact == "Severe":
            risk_level = "HIGH"
        elif impact == "Moderate" or anomalies:
            risk_level = "MODERATE"
        else:
            risk_level = "LOW"

        for a in anomalies:
            log(self.name, f"Flagging: {a}")

        summary = llm_reason(
            system="You are a Risk Officer. Classify overall rollout risk and justify in 2 sentences.",
            user=f"Risk level: {risk_level}. Anomalies: {anomalies}. PM impact: {impact}. Eng status: {status}.",
            fallback=f"{risk_level} risk. Anomalies and negative user impact indicate the rollout must be paused.",
        )
        log(self.name, f"Risk classification → {risk_level}")
        return {"risk_level": risk_level, "llm_summary": summary}


class CoordinatorAgent:
    name = "Coordinator"

    def run(self, data_out, mkt_out, pm_out, eng_out, risk_out) -> dict:
        log(self.name, "Aggregating all agent outputs for final decision")
        risk  = risk_out["risk_level"]
        score = pm_out["impact_score"]

        # Smart decision logic
        if risk == "HIGH" or score >= 7:
            decision = "PAUSE"
        elif risk == "MODERATE" or score >= 4:
            decision = "PROCEED_WITH_CAUTION"
        else:
            decision = "PROCEED"

        confidence = max(60, 100 - score * 4 - len(data_out["anomalies"]) * 3)

        log(self.name, f"Final decision → [bold]{decision}[/bold] | Confidence {confidence}%")

        return {
            "decision":       decision,
            "confidence_score": confidence,
            "rationale": [
                data_out["llm_summary"],
                mkt_out["llm_summary"],
                pm_out["llm_summary"],
                eng_out["llm_summary"],
            ],
            "risk_register": [
                {
                    "risk":       a,
                    "severity":   "High" if "CRITICAL" in a else "Medium",
                    "mitigation": "Immediate engineering investigation and hotfix deployment",
                }
                for a in data_out["anomalies"]
            ] or [{"risk": "None detected", "severity": "Low", "mitigation": "Continue monitoring"}],
            "action_plan_24_48h": [
                {"action": "Identify and hotfix crash root cause",       "owner": "Engineering",  "priority": "High"},
                {"action": "Scale backend infra to reduce P95 latency",  "owner": "Engineering",  "priority": "High"},
                {"action": "Communicate status update to affected users", "owner": "Marketing",    "priority": "Medium"},
                {"action": "Review release gates for next rollout",       "owner": "PM",           "priority": "Medium"},
                {"action": "Monitor DAU recovery for 48h post-fix",      "owner": "Data Analyst",  "priority": "Low"},
            ],
            "communication_plan": {
                "internal": f"[WAR ROOM] Decision: {decision}. Crash rate critical. All hands on hotfix. ETA 4h.",
                "external": "We are aware of performance issues affecting some users and are working urgently on a fix.",
            },
            "confidence_improvement_suggestions": [
                "Detailed crash stack traces from Sentry/Firebase",
                "Root cause analysis from on-call engineer",
                "A/B rollout data split by OS version",
                "Real-time session replay for affected users",
            ],
            "trace_log": trace_log,
        }


# ─────────────────────────────────────────────────────────────
# MAIN
# ─────────────────────────────────────────────────────────────
def main():
    if RICH:
        console.print(Panel.fit(
            "[bold red]WAR ROOM SIMULATION[/bold red]  ·  AI Multi-Agent Decision System",
            border_style="red"
        ))
    else:
        print("=== WAR ROOM SIMULATION START ===")

    console.print(f"\n[dim]Release Notes: {release_notes}[/dim]\n")

    # ── Instantiate agents
    data_agent = DataAnalystAgent()
    mkt_agent  = MarketingAgent()
    pm_agent   = PMAgent()
    eng_agent  = EngineeringAgent()
    risk_agent = RiskAgent()
    coord      = CoordinatorAgent()

    # ── Run pipeline sequentially
    console.print("[bold cyan]── STEP 1/6 · Data Analyst ──[/bold cyan]")
    data_out = data_agent.run(metrics)

    console.print("\n[bold cyan]── STEP 2/6 · Marketing ──[/bold cyan]")
    mkt_out = mkt_agent.run(feedback)

    console.print("\n[bold cyan]── STEP 3/6 · Product Manager ──[/bold cyan]")
    pm_out = pm_agent.run(data_out, mkt_out)

    console.print("\n[bold cyan]── STEP 4/6 · Engineering ──[/bold cyan]")
    eng_out = eng_agent.run(data_out)

    console.print("\n[bold cyan]── STEP 5/6 · Risk Officer ──[/bold cyan]")
    risk_out = risk_agent.run(data_out, pm_out, eng_out)

    console.print("\n[bold cyan]── STEP 6/6 · Coordinator (Final Decision) ──[/bold cyan]")
    final = coord.run(data_out, mkt_out, pm_out, eng_out, risk_out)

    # ── Print Final JSON
    console.print("\n")
    if RICH:
        console.print(Panel("[bold green]FINAL WAR ROOM OUTPUT JSON[/bold green]", style="on black"))
        syntax = Syntax(json.dumps(final, indent=2), "json", theme="monokai", line_numbers=True)
        console.print(syntax)
    else:
        print("\n=== FINAL OUTPUT ===")
        print(json.dumps(final, indent=2))

    # ── Save output to file
    out_path = os.path.join(os.path.dirname(__file__), "war_room_output.json")
    with open(out_path, "w") as f:
        json.dump(final, f, indent=2)
    console.print(f"\n[dim]Output saved → {out_path}[/dim]")


if __name__ == "__main__":
    main()
