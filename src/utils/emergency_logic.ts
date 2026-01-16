export function isEmergency(vitals: {
  heartRate: number;
  spo2: number;
  temperature: number;
  mlProbability: number;
}) {
  return (
    vitals.mlProbability > 0.7 ||
    vitals.heartRate > 120 ||
    vitals.spo2 < 92 ||
    vitals.temperature > 38
  );
}
