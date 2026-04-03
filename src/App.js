import React, { useState } from "react";

function App() {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("Please fill all fields correctly");
  };

  return (
    <div style={{
      maxWidth: "400px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Propose Workshop
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Workshop Type</label>
        <input
          style={inputStyle}
          type="text"
          placeholder="Enter workshop type"
        />

        <label>Date</label>
        <input
          style={inputStyle}
          type="date"
        />

        <div style={{ margin: "10px 0" }}>
          <input type="checkbox" />
          <span> I accept terms and conditions</span>
        </div>

        {error && (
          <p style={{ color: "red", fontSize: "14px" }}>{error}</p>
        )}

        <button style={buttonStyle}>
          Submit
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "8px 0",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "15px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

export default App;