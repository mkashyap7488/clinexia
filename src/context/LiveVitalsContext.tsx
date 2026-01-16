import { createContext, useContext, useEffect, useState } from 'react'
import { getLiveState } from '../api/liveState'

type Vital = {
  heartRate: number
  spo2: number
  temperature: number
  mlProbability: number
  alert: boolean
}

type LiveContextType = {
  vitals: Record<string, Vital>
}

const LiveVitalsContext = createContext<LiveContextType | null>(null)

export function LiveVitalsProvider({ children }: { children: React.ReactNode }) {
  const [vitals, setVitals] = useState<Record<string, Vital>>({})

  useEffect(() => {
    const id = setInterval(async () => {
      try {
        const data = await getLiveState()

        // 🔥 IMPORTANT LINE
        setVitals(data.patients) // <-- backend key
      } catch (e) {
        console.error('Live fetch failed', e)
      }
    }, 1000)

    return () => clearInterval(id)
  }, [])

  return (
    <LiveVitalsContext.Provider value={{ vitals }}>
      {children}
    </LiveVitalsContext.Provider>
  )
}

export function useLiveVitals() {
  const ctx = useContext(LiveVitalsContext)
  if (!ctx) throw new Error('useLiveVitals outside provider')
  return ctx
}
