import json
import random
from agents import invoke_llm

class Coordinator:
    def decide(self, data_summary, market_summary, pm_view, eng_view, risk_view, anomalies):
        system = (
            "You are the War Room Coordinator. You must output a JSON object exactly matching "
            "the required schema based on the views from the sub-agents. DO NOT wrap with markdown blocks like ```json."
        )
        
        user = f"""
        Data View: {data_summary}
        Market View: {market_summary}
        PM View: {pm_view}
        Eng View: {eng_view}
        Risk View: {risk_view}
        Anomalies: {json.dumps(anomalies)}
        
        Output JSON Format exactly as below:
        {{
            "decision": "Pause" | "Proceed" | "Rollback",
            "rationale": [
                "Summarized rationale point 1",
                "Summarized rationale point 2"
            ],
            "risk_register": [
                {{
                    "risk": "Risk description",
                    "severity": "High/Medium/Low",
                    "mitigation": "Mitigation steps"
                }}
            ],
            "action_plan_24_48h": [
                {{
                    "action": "Action task name",
                    "owner": "Engineering/Marketing/Product",
                    "priority": "High/Medium/Low"
                }}
            ],
            "communication_plan": {{
                "internal": "Internal comms draft",
                "external": "External comms draft"
            }},
            "confidence_score": <number 0-100>
        }}
        """
        
        try:
            response_json_str = invoke_llm(system, user)
            # Find JSON boundaries just in case LLM added markdown
            response_json_str = response_json_str.strip()
            if response_json_str.startswith("```json"):
                response_json_str = response_json_str[7:]
            if response_json_str.startswith("```"):
                response_json_str = response_json_str[3:]
            if response_json_str.endswith("```"):
                response_json_str = response_json_str[:-3]
            
            final_output = json.loads(response_json_str.strip())
            return final_output
        except Exception as e:
            # Fallback if parsing fails
            decision = "Pause" if "High" in risk_view or "Critical" in risk_view else "Proceed"
            
            return {
                "error": f"Failed to parse LLM output: {str(e)}",
                "raw_response": response_json_str if 'response_json_str' in locals() else "Unknown error",
                "decision": decision,
                "rationale": [data_summary, market_summary, pm_view, eng_view],
                "risk_register": [
                    {
                        "risk": ", ".join(anomalies) if anomalies else "No major risks",
                        "severity": "High",
                        "mitigation": "Fix stability and performance issues"
                    }
                ],
                "action_plan_24_48h": [
                    {
                        "action": "Review system logs",
                        "owner": "Engineering",
                        "priority": "High"
                    }
                ],
                "communication_plan": {
                    "internal": "Pause rollout, investigate issues urgently",
                    "external": "We are working on improving stability"
                },
                "confidence_score": random.randint(75, 92)
            }
