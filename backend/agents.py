import os
import json
from dotenv import load_dotenv
from groq import Groq

# Load environment variables
load_dotenv()

# Initialize Groq client
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

def invoke_llm(system_prompt: str, user_prompt: str) -> str:
    """Helper method to invoke the Groq LLM with a system and user prompt."""
    try:
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",  # Updated to a valid and fast Groq model
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.2,
            max_tokens=1024,
        )
        return completion.choices[0].message.content
    except Exception as e:
        return f"Error contacting Groq API: {str(e)}"

class DataAnalystAgent:
    def run(self, metrics: dict, metric_insights: dict, anomalies: list) -> str:
        system = (
            "You are an expert Data Analyst. Analyze the incoming metrics, calculated insights, "
            "and anomalies, and provide a concise summary (2-3 sentences) on the health of the system."
        )
        user = (
            f"Metrics Data: {json.dumps(metrics)}\n"
            f"Insights: {json.dumps(metric_insights)}\n"
            f"Anomalies Detected: {json.dumps(anomalies)}"
        )
        # We can either return the raw insight dict or use LLM to summarize
        llm_response = invoke_llm(system, user)
        return llm_response

class MarketingAgent:
    def run(self, feedback: list, feedback_insights: dict) -> str:
        system = (
            "You are a Marketing & User Experience Lead. Review the user feedback and negative keyword counts. "
            "Identify the chief user pain points and summarize the core sentiment in 2-3 sentences."
        )
        user = (
            f"Feedback Strings: {json.dumps(feedback)}\n"
            f"Automated Insights: {json.dumps(feedback_insights)}\n"
        )
        return invoke_llm(system, user)

class PMAgent:
    def run(self, analyst_summary: str, marketing_summary: str) -> str:
        system = (
            "You are a Product Manager. Review the data analyst summary and marketing summary. "
            "Provide a conclusion on the severity of the user impact and next steps for the product team (2-3 sentences)."
        )
        user = (
            f"Data Analyst View: {analyst_summary}\n"
            f"Marketing View: {marketing_summary}"
        )
        return invoke_llm(system, user)

class EngineeringAgent:
    def run(self, anomalies: list, analyst_summary: str) -> str:
        system = (
            "You are an Engineering Lead. Review the detected anomalies and data analyst's health summary. "
            "Determine the critical system instability issues and propose quick engineering mitigations (2-3 sentences)."
        )
        user = (
            f"Anomalies: {json.dumps(anomalies)}\n"
            f"Data Analyst View: {analyst_summary}"
        )
        return invoke_llm(system, user)

class RiskAgent:
    def run(self, anomalies: list, eng_view: str) -> str:
        system = (
            "You are a Risk Assessment Officer. Evaluate the engineering view and anomalies. "
            "Classify the overall risk as Low, Moderate, High, or Critical. Give a very brief justification."
        )
        user = (
            f"Anomalies: {json.dumps(anomalies)}\n"
            f"Engineering View: {eng_view}"
        )
        return invoke_llm(system, user)
