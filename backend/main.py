"""
FastAPI server — War Room AI Decision System
Endpoints:
  GET  /status   → health check
  POST /run      → run war_room.py simulation, return structured JSON result
  GET  /result   → return latest war_room_output.json
"""

import subprocess, sys, json, os
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="War Room API", version="1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).parent
OUTPUT_FILE = BASE_DIR / "war_room_output.json"


@app.get("/status")
def status():
    return {"status": "online", "output_exists": OUTPUT_FILE.exists()}


@app.post("/run")
def run_simulation():
    """Triggers war_room.py and returns the freshly generated decision JSON."""
    try:
        result = subprocess.run(
            [sys.executable, str(BASE_DIR / "war_room.py")],
            capture_output=True, text=True, timeout=120, cwd=str(BASE_DIR)
        )
        if result.returncode != 0:
            raise HTTPException(status_code=500, detail=f"Simulation error:\n{result.stderr}")
        if not OUTPUT_FILE.exists():
            raise HTTPException(status_code=500, detail="Output file not generated")
        return json.loads(OUTPUT_FILE.read_text())
    except subprocess.TimeoutExpired:
        raise HTTPException(status_code=504, detail="Simulation timed out after 120s")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/result")
def get_result():
    """Returns the latest war_room_output.json"""
    if not OUTPUT_FILE.exists():
        raise HTTPException(status_code=404, detail="No output yet. POST /run first.")
    return json.loads(OUTPUT_FILE.read_text())
