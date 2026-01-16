import React from "react";
import { useLiveVitals } from "../../context/LiveVitalsContext";

const MonitoringPage = () => {
  const { vitals } = useLiveVitals();

  // Data hi nahi aaya
  if (!vitals || Object.keys(vitals).length === 0) {
    return <p>Loading monitoring data...</p>;
  }

  // Example patient
  const patient = vitals["P001"];

  if (!patient) {
    return <p>Patient P001 data not found</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Monitoring</h2>

      <p><strong>Heart Rate:</strong> {patient.heartRate}</p>
      <p><strong>SpO₂:</strong> {patient.spo2}</p>
      <p><strong>Temperature:</strong> {patient.temperature}</p>
      <p><strong>ML Probability:</strong> {patient.mlProbability}</p>
      <p><strong>Alert:</strong> {patient.alert ? "YES" : "NO"}</p>
    </div>
  );
};

export default MonitoringPage;
