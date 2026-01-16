import { useLiveVitals } from '../../context/LiveVitalsContext'
import { mockPatients } from '../../data/mockData'
import { Button } from './ui/button'

export function PatientDetailDoctor({
  patientId,
  onBack,
}: {
  patientId: string
  onBack: () => void
}) {
  const patient = mockPatients.find(p => p.id === patientId)
  const { vitals } = useLiveVitals()
  const v = vitals[patientId]

  if (!patient || !v) return null

  return (
    <div className="space-y-4">
      <Button onClick={onBack}>Back</Button>

      <h2 className="text-xl font-semibold">{patient.name}</h2>

      <p>❤️ Heart Rate: {v.heartRate}</p>
      <p>🫁 SpO₂: {v.spo2}%</p>
      <p>🌡 Temperature: {v.temperature}°C</p>
      <p>🤖 ML Risk: {(v.mlProbability * 100).toFixed(1)}%</p>
    </div>
  )
}
