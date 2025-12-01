#!/usr/bin/env python3
import sys, json, joblib
from pathlib import Path

MODEL_PATH = Path(__file__).resolve().parents[4] / "ml" / "models" / "forecast.joblib"
MODEL = joblib.load(str(MODEL_PATH))

def main():
    payload = json.load(sys.stdin)

    features = [
        payload["growingDegreeDays"],
        payload["precipitation"],
        payload["soilMoisture"]
    ]

    prediction = MODEL.predict([features])[0]
    print(json.dumps({"predictedYield": float(prediction)}))

if __name__ == "__main__":
    main()