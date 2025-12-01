import joblib
from sklearn.ensemble import RandomForestRegressor
import numpy as np

# Create fake training data
# Each row: [growingDegreeDays, precipitation, soilMoisture]
X = np.array([
    [1000, 50, 20],
    [1200, 60, 25],
    [1300, 55, 22],
    [1100, 65, 28]
])

# Fake target yields
y = np.array([5.0, 6.0, 6.5, 5.5])

# Train the model
model = RandomForestRegressor(n_estimators=10, random_state=42)
model.fit(X, y)

# Save the model
joblib.dump(model, "ml/models/forecast.joblib")

print("✅ Model saved as ml/models/forecast.joblib")

"""
~/Downloads/crop-yield-forecast  main +34 !34 ?767  echo '{"growingDegreeDays":1234.5,"precipitation":56.7,"soilMoisture":23.4}' | \
python3 ml/models/predict.py
{"predictedYield": 6.3}
"""

"""
 ~/Downloads/crop-yield-forecast  main +34 !34 ?767  curl -X POST http://localhost:8080/api/v1/yield-forecast \
  -H "Content-Type: application/json" \
  -d '{
        "fieldId":"field-123",
        "growingDegreeDays":1234.5,
        "precipitation":56.7,
        "soilMoisture":23.4
      }'
{"timestamp":"2025-07-09T17:18:49.496+00:00","status":500,"error":"Internal Server Error","path":"/api/v1/yield-forecast"}% 
"""

