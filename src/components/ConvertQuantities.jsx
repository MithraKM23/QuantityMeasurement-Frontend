import React, { useState } from "react";

function ConvertQuantities() {
  const [form, setForm] = useState({
    thisQuantityDTO: { value: "", unit: "", measurementType: "" },
    thatQuantityDTO: { value: "", unit: "", measurementType: "" }
  });
  const [result, setResult] = useState(null);

  // Units by measurement type
  const unitOptions = {
    LengthUnit: ["INCHES", "FEET", "YARDS", "CENTIMETERS"],
    WeightUnit: ["MILLIGRAM", "GRAM", "KILOGRAM", "POUND", "TONNE"],
    VolumeUnit: ["MILLILITER", "LITER", "GALLON", "CUBIC_METER"],
    TemperatureUnit: ["CELSIUS", "FAHRENHEIT", "KELVIN"]
  };

  const handleChange = (e, dto, field) => {
    setForm({
      ...form,
      [dto]: { ...form[dto], [field]: e.target.value }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8081/api/v1/quantities/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Conversion failed", err);
    }
  };

  return (
    <div className="card">
      <h2>Convert Quantities</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Source Value</label>
          <input
            type="number"
            value={form.thisQuantityDTO.value}
            onChange={(e) => handleChange(e, "thisQuantityDTO", "value")}
            required
          />
          <select
            value={form.thisQuantityDTO.measurementType}
            onChange={(e) => handleChange(e, "thisQuantityDTO", "measurementType")}
            required
          >
            <option value="">Select Measurement Type</option>
            <option value="LengthUnit">LengthUnit</option>
            <option value="WeightUnit">WeightUnit</option>
            <option value="VolumeUnit">VolumeUnit</option>
            <option value="TemperatureUnit">TemperatureUnit</option>
          </select>
          {form.thisQuantityDTO.measurementType && (
            <select
              value={form.thisQuantityDTO.unit}
              onChange={(e) => handleChange(e, "thisQuantityDTO", "unit")}
              required
            >
              <option value="">Select Unit</option>
              {unitOptions[form.thisQuantityDTO.measurementType].map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          )}
        </div>

        <div className="input-group">
          <label>Target Unit</label>
          <input
            type="number"
            value={form.thatQuantityDTO.value}
            onChange={(e) => handleChange(e, "thatQuantityDTO", "value")}
            required
          />
          <select
            value={form.thatQuantityDTO.measurementType}
            onChange={(e) => handleChange(e, "thatQuantityDTO", "measurementType")}
            required
          >
            <option value="">Select Measurement Type</option>
            <option value="LengthUnit">LengthUnit</option>
            <option value="WeightUnit">WeightUnit</option>
            <option value="VolumeUnit">VolumeUnit</option>
            <option value="TemperatureUnit">TemperatureUnit</option>
          </select>
          {form.thatQuantityDTO.measurementType && (
            <select
              value={form.thatQuantityDTO.unit}
              onChange={(e) => handleChange(e, "thatQuantityDTO", "unit")}
              required
            >
              <option value="">Select Unit</option>
              {unitOptions[form.thatQuantityDTO.measurementType].map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          )}
        </div>

        <button type="submit">Convert</button>
      </form>

      {result && (
        <div className="result">
          <p>Converted Value: {result.resultValue}</p>
          <p>Converted Unit: {result.resultUnit}</p>
          {result.error && <p className="error">Error: {result.errorMessage}</p>}
        </div>
      )}
    </div>
  );
}

export default ConvertQuantities;
