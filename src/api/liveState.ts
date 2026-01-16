export async function getLiveState() {
  const res = await fetch("http://127.0.0.1:8000/live-state");
  if (!res.ok) throw new Error("Live state failed");
  return res.json();
}
