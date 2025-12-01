#!/usr/bin/env python3
import sys, json, joblib
from pathlib import Path

# Load the model
MODEL_PATH = Path(__file__).parent / "forecast.joblib"
MODEL = joblib.load(str(MODEL_PATH))

def main():
    payload = json.load(sys.stdin)

    # Example: adjust to your actual feature order
    features = [
        payload["growingDegreeDays"],
        payload["precipitation"],
        payload["soilMoisture"],
        # add more features if needed
    ]

    prediction = MODEL.predict([features])[0]
    print(json.dumps({"predictedYield": float(prediction)}))

if __name__ == "__main__":
    main()