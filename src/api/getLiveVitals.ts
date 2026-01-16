export async function getLiveVitals(patientId: string) {
  const res = await fetch(`http://127.0.0.1:8000/vitals/${patientId}`);
  if (!res.ok) throw new Error("Vitals fetch failed");
  return res.json();
}
