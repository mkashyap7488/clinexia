import { useState, useEffect } from 'react';
import { Heart, Droplet, Thermometer, Activity } from 'lucide-react';
import { mockPatients, generateLiveVitalsHistory, getVitalStatus } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function NurseDashboard() {
  // Show ALL patients, sorted by critical condition
  const allPatients = [...mockPatients].sort((a, b) => {
    const statusPriority = { 'Critical': 0, 'Recovering': 1, 'Stable': 2 };
    return statusPriority[a.status] - statusPriority[b.status];
  });
  const allPatientIds = allPatients.map(p => p.id);

  const [liveVitals, setLiveVitals] = useState<Record<string, any>>({});

  useEffect(() => {
    // Initialize live vitals for ALL patients
    const initialVitals: Record<string, any> = {};
    allPatientIds.forEach((id) => {
      const history = generateLiveVitalsHistory(id);
      initialVitals[id] = history[history.length - 1];
    });
    setLiveVitals(initialVitals);

    // Simulate live updates every 5 seconds for ALL patients
    const interval = setInterval(() => {
      setLiveVitals((prev) => {
        const updated = { ...prev };
        allPatientIds.forEach((id) => {
          const history = generateLiveVitalsHistory(id);
          updated[id] = history[history.length - 1];
        });
        return updated;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Get room number based on patient ID
  const getRoomNumber = (patientId: string) => {
    const roomMap: Record<string, string> = {
      'P001': '301',
      'P002': '205',
      'P003': '303',
      'P004': '102',
      'P005': '204',
      'P006': '301',
    };
    return roomMap[patientId] || '000';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header with Nurse Theme */}
      <div className="animate-in slide-in-from-top-4 duration-500 bg-gradient-to-r from-purple-50 to-teal-50 rounded-2xl p-6 border-2 border-purple-200">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl lg:text-3xl font-semibold text-[#0F172A]">
              Live Monitoring
            </h1>
            <p className="text-[#64748B]">Real-time patient vitals monitoring</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 mt-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
            </span>
            <span className="text-sm font-semibold text-purple-700">Nurse Portal Active</span>
          </div>
          <div className="flex items-center gap-2 ml-auto flex-wrap">
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border-2 border-purple-200 shadow-sm">
              <span className="text-xs font-semibold text-[#64748B]">Total:</span>
              <span className="text-sm font-bold text-[#0F172A]">{allPatients.length}</span>
            </div>
            <div className="flex items-center gap-2 bg-red-50 px-3 py-1.5 rounded-lg border-2 border-red-300 shadow-sm">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="text-xs font-semibold text-red-700">Critical:</span>
              <span className="text-sm font-bold text-red-700">
                {allPatients.filter(p => p.status === 'Critical').length}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-orange-50 px-3 py-1.5 rounded-lg border-2 border-orange-300 shadow-sm">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              <span className="text-xs font-semibold text-orange-700">Recovering:</span>
              <span className="text-sm font-bold text-orange-700">
                {allPatients.filter(p => p.status === 'Recovering').length}
              </span>
            </div>
            <div className="flex items-center gap-2 bg-teal-50 px-3 py-1.5 rounded-lg border-2 border-teal-300 shadow-sm">
              <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
              <span className="text-xs font-semibold text-teal-700">Stable:</span>
              <span className="text-sm font-bold text-teal-700">
                {allPatients.filter(p => p.status === 'Stable').length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Patient monitoring cards */}
      <div className="space-y-6">
        {allPatients.map((patient, index) => {
          const vitals = liveVitals[patient.id];
          if (!vitals) return null;

          const hrStatus = getVitalStatus('heartRate', vitals.heartRate);
          const spo2Status = getVitalStatus('spo2', vitals.spo2);
          const tempStatus = getVitalStatus('temperature', vitals.temperature);

          return (
            <div
              key={patient.id}
              className="bg-gradient-to-br from-white to-purple-50/30 rounded-xl lg:rounded-2xl p-6 shadow-md border-2 border-purple-100 hover:shadow-xl hover:border-purple-300 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Patient Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-[#0F172A] mb-1">
                    {patient.name}
                  </h2>
                  <p className="text-sm text-[#64748B] mb-2">
                    Room {getRoomNumber(patient.id)} · {patient.assignedDoctor}
                  </p>
                  {/* Disease/Condition Display - Nurse Theme */}
                  <div className="inline-flex items-center gap-2 bg-gradient-to-br from-purple-50 to-teal-50 rounded-lg px-3 py-1.5 border-2 border-purple-300 mt-1 shadow-sm">
                    <Activity className="w-4 h-4 text-purple-600" />
                    <div>
                      <span className="text-[10px] text-purple-700 font-semibold uppercase tracking-wide">Diagnosis: </span>
                      <span className="text-xs font-semibold text-[#0F172A]">{patient.condition}</span>
                    </div>
                  </div>
                </div>
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 shadow-sm ${patient.status === 'Stable'
                      ? 'bg-teal-100 text-teal-700 border-2 border-teal-300'
                      : patient.status === 'Critical'
                        ? 'bg-red-50 text-red-500 border-2 border-red-300 animate-pulse'
                        : 'bg-orange-50 text-orange-500 border-2 border-orange-300'
                    }`}
                >
                  {patient.status}
                </span>
              </div>

              {/* Current Vitals - 3 boxes with Nurse Theme */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {/* Heart Rate */}
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border-2 border-purple-300 transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-medium text-purple-900">Heart Rate</span>
                    </div>
                    <span className="relative flex items-center gap-1.5 text-xs font-semibold text-purple-600 bg-white px-2.5 py-1 rounded-full shadow-md">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                      </span>
                      LIVE
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-4xl font-semibold text-purple-900">
                      {vitals.heartRate}
                    </span>
                    <span className="text-sm text-purple-700 ml-2">bpm</span>
                  </div>
                </div>

                {/* SpO2 */}
                <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-4 border-2 border-teal-300 transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Activity className="w-5 h-5 text-teal-600" />
                      <span className="text-sm font-medium text-teal-900">SpO₂</span>
                    </div>
                    <span className="relative flex items-center gap-1.5 text-xs font-semibold text-teal-600 bg-white px-2.5 py-1 rounded-full shadow-md">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                      </span>
                      LIVE
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-4xl font-semibold text-teal-900">
                      {vitals.spo2}
                    </span>
                    <span className="text-sm text-teal-700 ml-2">%</span>
                  </div>
                </div>

                {/* Temperature */}
                <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl p-4 border-2 border-pink-300 transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Thermometer className="w-5 h-5 text-pink-600" />
                      <span className="text-sm font-medium text-pink-900">Temperature</span>
                    </div>
                    <span className="relative flex items-center gap-1.5 text-xs font-semibold text-pink-600 bg-white px-2.5 py-1 rounded-full shadow-md">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                      </span>
                      LIVE
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-4xl font-semibold text-pink-900">
                      {vitals.temperature}
                    </span>
                    <span className="text-sm text-pink-700 ml-2">°F</span>
                  </div>
                </div>
              </div>

              {/* Trend Charts - 3 small graphs with Nurse Theme */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Heart Rate Trend */}
                <div className="bg-purple-50 rounded-xl p-4 border-2 border-purple-200">
                  <h3 className="text-sm font-medium text-purple-700 mb-3">Heart Rate Trend</h3>
                  <MiniVitalGraph
                    patientId={patient.id}
                    vitalType="heartRate"
                    color="#A855F7"
                  />
                </div>

                {/* SpO2 Trend */}
                <div className="bg-teal-50 rounded-xl p-4 border-2 border-teal-200">
                  <h3 className="text-sm font-medium text-teal-700 mb-3">SpO₂ Trend</h3>
                  <MiniVitalGraph
                    patientId={patient.id}
                    vitalType="spo2"
                    color="#14B8A6"
                  />
                </div>

                {/* Temperature Trend */}
                <div className="bg-pink-50 rounded-xl p-4 border-2 border-pink-200">
                  <h3 className="text-sm font-medium text-pink-700 mb-3">Temperature Trend</h3>
                  <MiniVitalGraph
                    patientId={patient.id}
                    vitalType="temperature"
                    color="#EC4899"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MiniVitalGraph({
  patientId,
  vitalType,
  color,
}: {
  patientId: string;
  vitalType: 'heartRate' | 'spo2' | 'temperature';
  color: string;
}) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const history = generateLiveVitalsHistory(patientId);
    const chartData = history.slice(-15).map((item) => ({
      time: new Date(item.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      value: item[vitalType],
    }));
    setData(chartData);

    const interval = setInterval(() => {
      const newHistory = generateLiveVitalsHistory(patientId);
      const newChartData = newHistory.slice(-15).map((item) => ({
        time: new Date(item.timestamp).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        value: item[vitalType],
      }));
      setData(newChartData);
    }, 5000);

    return () => clearInterval(interval);
  }, [patientId, vitalType]);

  return (
    <ResponsiveContainer width="100%" height={100}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
          animationDuration={1000}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}