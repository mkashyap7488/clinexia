export async function getAllVitals() {
  const res = await fetch("http://localhost:8000/vitals");
  if (!res.ok) throw new Error("Failed");
  return res.json();
}
