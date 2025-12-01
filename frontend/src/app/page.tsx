"use client";
import { useState } from "react";

export default function Home() {
  const [gdd, setGdd] = useState<number | "">("");
  const [precip, setPrecip] = useState<number | "">("");
  const [soil, setSoil] = useState<number | "">("");
  const [errors, setErrors] = useState<{ gdd?: string; precip?: string; soil?: string }>({});
  const [prediction, setPrediction] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors: typeof errors = {};
    if (gdd === "" || gdd <= 0) newErrors.gdd = "Enter a number > 0";
    if (precip === "" || precip <= 0) newErrors.precip = "Enter a number > 0";
    if (soil === "" || soil <= 0) newErrors.soil = "Enter a number > 0";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const predict = async () => {
    if (!validate()) return;
    setLoading(true);
    setPrediction(null);

    const res = await fetch("http://localhost:8080/api/v1/yield-forecast", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fieldId: "field-123",
        growingDegreeDays: gdd,
        precipitation: precip,
        soilMoisture: soil,
      }),
    });
    const data = await res.json();
    setPrediction(data.predictedYield);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <header className="mb-8 flex items-center space-x-3">
        <img src="/globe.svg" alt="Logo" className="w-12 h-12" />
        <h1 className="text-3xl font-bold text-gray-800">Yield Forecast</h1>
      </header>

      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        {/** Growing Degree Days */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Growing Degree Days
          </label>
          <input
            type="number"
            placeholder="e.g., 1200"
            value={gdd}
            onChange={(e) => setGdd(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full border border-gray-300 rounded px-3 py-2 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.gdd && (
            <p className="mt-1 text-sm text-red-600">{errors.gdd}</p>
          )}
        </div>

        {/** Precipitation */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Precipitation
          </label>
          <input
            type="number"
            placeholder="e.g., 75"
            value={precip}
            onChange={(e) => setPrecip(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full border border-gray-300 rounded px-3 py-2 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.precip && (
            <p className="mt-1 text-sm text-red-600">{errors.precip}</p>
          )}
        </div>

        {/** Soil Moisture */}
        <div className="mb-4">
          <label className="block mb-1 font-medium text-gray-700">
            Soil Moisture
          </label>
          <input
            type="number"
            placeholder="e.g., 20"
            value={soil}
            onChange={(e) => setSoil(e.target.value === "" ? "" : Number(e.target.value))}
            className="w-full border border-gray-300 rounded px-3 py-2 text-black placeholder-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.soil && (
            <p className="mt-1 text-sm text-red-600">{errors.soil}</p>
          )}
        </div>

        {/** Button */}
        <button
          onClick={predict}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition-transform transform hover:scale-105 focus:outline-none disabled:opacity-50"
        >
          {loading ? "Predicting..." : "Predict"}
        </button>

        {/** Result */}
        {prediction !== null && (
          <div className="mt-4 flex items-center space-x-2 text-green-700 font-semibold">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span>Predicted Yield: {prediction.toFixed(2)}</span>
          </div>
        )}
      </div>
    </main>
  );
}