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
    "UI looks modern",
    "App feels unstable",
    "Much better than before",
    "Battery drain increased",
    "Notifications delayed",
    "Random crashes again"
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

# -----------------------------
# TOOLS
# -----------------------------
def analyze_metrics(metrics: dict):
    return {
        "crash_increase":   round(metrics["crash_rate"][-1]      - metrics["crash_rate"][0], 2),
        "dau_drop":         metrics["dau"][0]                     - metrics["dau"][-1],
        "latency_spike":    metrics["latency_p95"][-1]            - metrics["latency_p95"][0],
        "conversion_drop":  metrics["conversion_rate"][0]         - metrics["conversion_rate"][-1],
        "retention_d1_drop":metrics["retention_d1"][0]            - metrics["retention_d1"][-1],
        "retention_d7_drop":metrics["retention_d7"][0]            - metrics["retention_d7"][-1],
        "churn_increase":   round(metrics["churn"][-1]           - metrics["churn"][0], 2),
        "ticket_surge":     metrics["support_tickets"][-1]        - metrics["support_tickets"][0],
        "summary": "Crashes ↑ | DAU ↓ | Latency ↑ | Retention D1↓ D7↓ | Churn ↑ | Conversion ↓"
    }

def summarize_feedback(feedback: list):
    negative_keywords = ["crash", "bug", "error", "slow", "frustrating", "fail"]
    negative = sum(any(k in f.lower() for k in negative_keywords) for f in feedback)
    return {
        "negative_count": negative,
        "summary": f"{negative} negative feedbacks detected"
    }

def detect_anomalies(metrics: dict):
    anomalies = []
    if metrics["crash_rate"][-1] > 5:
        anomalies.append("High crash rate spike")
    if metrics["latency_p95"][-1] > 350:
        anomalies.append("Latency spike detected")
    if metrics["support_tickets"][-1] > 150:
        anomalies.append("Support tickets surge")
    return anomalies
