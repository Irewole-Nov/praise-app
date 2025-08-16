"use client";
import { eventNames } from "process";
import { useState } from "react";

export default function Home() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState("");

  const handleSubmit = (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w) {
      alert("Only numbers allowed")
      return};

    let bmiValue = parseFloat((w / (h * h)).toFixed(2));
    setBmi(bmiValue);

    let cat = "";
    if (bmiValue < 18.5) cat = "Underweight";
    else if (bmiValue < 24.9) cat = "Normal weight";
    else if (bmiValue < 29.9) cat = "Overweight";
    else cat = "Obesity";

    setCategory(cat);
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 >BMI Calculator</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6 rounded shadow-md">
        <input
          type="text"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="border p-2 rounded"
        />
        <button type="submit">
          Calculate BMI
        </button>
      </form>

      {bmi && (
        <div className="mt-6 text-center">
          <p className="text-lg">Your BMI: <strong>{bmi}</strong></p>
          <p className="text-md">Category: {category}</p>
        </div>
      )}
    </div>
  );
}
