/*import React, { useState } from "react";

function SubtractQuantities() {
  const [form, setForm] = useState({
    thisQuantityDTO: { value: "", unit: "", measurementType: "" },
    thatQuantityDTO: { value: "", unit: "", measurementType: "" }
  });
  const [result, setResult] = useState(null);

  const handleChange = (e, dto, field) => {
    setForm({
      ...form,
      [dto]: { ...form[dto], [field]: e.target.value }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:8081/api/v1/quantities/subtract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await response.json();
    setResult(data);
  };

  return (
    <div className="card">
      <h2>Subtract Quantities</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>First Value</label>
          <input type="number" onChange={(e) => handleChange(e, "thisQuantityDTO", "value")} />
          <input type="text" placeholder="Unit" onChange={(e) => handleChange(e, "thisQuantityDTO", "unit")} />
          <input type="text" placeholder="Measurement Type" onChange={(e) => handleChange(e, "thisQuantityDTO", "measurementType")} />
        </div>
        <div className="input-group">
          <label>Second Value</label>
          <input type="number" onChange={(e) => handleChange(e, "thatQuantityDTO", "value")} />
          <input type="text" placeholder="Unit" onChange={(e) => handleChange(e, "thatQuantityDTO", "unit")} />
          <input type="text" placeholder="Measurement Type" onChange={(e) => handleChange(e, "thatQuantityDTO", "measurementType")} />
        </div>
        <button type="submit">Subtract</button>
      </form>
      {result && (
        <div className="result">
          <p>Result Value: {result.resultValue}</p>
          <p>Result Unit: {result.resultUnit}</p>
          {result.error && <p className="error">Error: {result.errorMessage}</p>}
        </div>
      )}
    </div>
  );
}

export default SubtractQuantities;*/


import React, { useState } from "react";

function SubtractQuantities() {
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
      const response = await fetch("http://localhost:8081/api/v1/quantities/subtract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error("Error performing subtract operation", err);
    }
  };

  return (
    <div className="card">
      <h2>Subtract Quantities</h2>
      <form onSubmit={handleSubmit}>
        {/* First Quantity */}
        <div className="input-group">
          <label>First Value</label>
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

        {/* Second Quantity */}
        <div className="input-group">
          <label>Second Value</label>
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

        <button type="submit">Subtract</button>
      </form>

      {result && (
        <div className="result">
          <p>Result Value: {result.resultValue}</p>
          <p>Result Unit: {result.resultUnit}</p>
          {result.error && <p className="error">Error: {result.errorMessage}</p>}
        </div>
      )}
    </div>
  );
}

export default SubtractQuantities;

