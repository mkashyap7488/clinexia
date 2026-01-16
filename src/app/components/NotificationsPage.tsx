import { useEffect, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { getLiveState } from '../../api/liveState'
import { isEmergency } from '../../utils/emergency_logic'

export function NotificationsPage() {
  const [alerts, setAlerts] = useState<any[]>([])

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = await getLiveState()

        const newAlerts = data
          .filter((p: any) =>
            isEmergency({
              heartRate: p.heart_rate,
              spo2: p.spo2,
              temperature: p.temperature,
              mlProbability: p.ml_probability ?? 0,
            })
          )
          .map((p: any) => ({
            id: crypto.randomUUID(),
            message: `Patient ${p.patient_id} in critical condition`,
            time: new Date().toLocaleTimeString(),
          }))

        setAlerts(newAlerts)
      } catch (e) {
        console.error(e)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>

      {alerts.length === 0 && (
        <p className="text-gray-500">No active alerts</p>
      )}

      {alerts.map((a) => (
        <div
          key={a.id}
          className="p-4 bg-red-50 border-l-4 border-red-500 rounded-xl"
        >
          <div className="flex gap-2 items-center">
            <AlertTriangle className="text-red-600" />
            <span>{a.message}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">{a.time}</p>
        </div>
      ))}
    </div>
  )
}
