# 🚀 Multi-Agent Launch Decision System (MLDS)

Welcome to the **Multi-Agent Launch Decision System (MLDS)**, an autonomous multi-agent simulation designed to intelligently monitor feature rollouts, process system telemetry, analyze user feedback, and make critical Proceed/Pause decisions in real-time.

## 🌟 Capabilities Overview

This project implements a complete multi-agent orchestrator:
- **🤖 6 Specialized Agents:** Data Analyst, Marketing, Product Manager, Engineering, Risk, and Coordinator.
- **🛠️ Programmatic Tool Usage:** Agents autonomously consume raw mock data via programmatic Python functions (`analyze_metrics()`, `summarize_feedback()`, `detect_anomalies()`).
- **📊 Structured JSON Output:** A final, deterministic decision matrix complete with rationale, an actionable risk register, and communication plans.
- **🔍 Full Traceability:** A live React dashboard visualizes the backend reasoning traces and tool payloads in real-time.

---

## ⚙️ Environment Variables

Before starting, you must configure the LLM reasoning engine. This system uses **Groq** (`llama-3.1-8b-instant`) for blazing-fast inference.

1. Navigate to the `backend/` directory.
2. Create a `.env` file containing your key:

```env
GROQ_API_KEY="your_groq_api_key_here"
```

---

## 🛠️ Setup Instructions

### 1. Backend Setup (Python)
The simulation requires Python 3.9+.

```bash
cd backend

# 1. Create and active a virtual environment
python -m venv venv

# For Windows:
.\venv\Scripts\activate
# For Mac/Linux:
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt
```

### 2. Frontend Setup (React/Vite)
The interactive dashboard requires Node.js.

```bash
# From the root directory:
npm install
```

---

## 🏃‍♂️ How to Run the Program End-to-End

You can run the system in two ways: via the **Terminal CLI**, or via the interactive **Full Stack Dashboard**.

### Method A: Terminal CLI Only (Quickest)
To run the pure Multi-Agent Python simulation and generate the required `war_room_output.json`:

```bash
cd backend
python war_room.py
```
*✨ **What to expect:** The console will display a rich execution sequence showing each agent's reasoning. Once finished, the required `war_room_output.json` file is seamlessly generated in the `backend/` folder!*


### Method B: Full-Stack Web Dashboard (Recommended)
This runs the FastAPI backend and connects the beautiful interactive React dashboard.

**Terminal 1: Start the Backend API**
```bash
cd backend
# Make sure your virtual environment is still activated!
uvicorn main:app --port 8000 --reload
```

**Terminal 2: Start the Frontend UI**
```bash
# In the project root directory
npm run dev
```

*✨ **What to expect:** Open `http://localhost:5173` in your browser. Navigate to the **"Agent Logs"** tab and click **"Run Simulation"** to trigger the Python workflow. Watch the pipeline update live and view the AI's final war room output!*

---

## ✅ Functional Dashboard Sections

The React UI has been optimized to focus strictly on the multi-agent assessment requirements. The following sections are fully wired and functional:
- **🖥️ Command Center (`/`)**: Displays the most recent decision out of the simulation (Proceed/Pause), backed by the generated Risk Register and Action Plan.
- **📜 Agent Logs (`/logs`)**: The core interactive view. Contains the **"Run Simulation"** execution button, visualizes the step-by-step agent pipeline, and displays the full chronological trace of agent reasoning and programmatic tool triggers.
- **⚠️ Risk Analysis (`/risk`)**: Aggregates the 7-day telemetry metrics into visual cards (using historical baseline vs mock current values).

*(Note: Unused sidebar links like "Market Pulse" or "Settings" were deliberately removed to keep the codebase lean and assessment-focused).*

---

## 📁 Key File Structure

- `backend/war_room.py` ➔ Core engine and entry point for the text simulation.
- `backend/agents.py` ➔ LLM logic and dynamic system prompts for all 6 sub-agents.
- `backend/data.py` ➔ The mock time-series metrics and user feedback dataset.
- `backend/main.py` ➔ FastAPI server connecting the Python AI engine to the UI.
- `src/` ➔ The React + Tailwind frontend dashboard visualization.
