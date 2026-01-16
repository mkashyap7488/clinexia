import { useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { HomePage } from './components/HomePage'
import { LoginPage } from './components/LoginPage'
import { DoctorDashboard } from './components/DoctorDashboard'
import { NurseDashboard } from './components/NurseDashboard'
import { ReceptionistDashboard } from './components/ReceptionistDashboard'
import { PatientsPage } from './components/PatientsPage'
import { PatientDetailDoctor } from './components/PatientDetailDoctor'
import { PatientDetailNurse } from './components/PatientDetailNurse'
import { NotificationsPage } from './components/NotificationsPage'
import { SettingsPage } from './components/SettingsPage'
import { ReportsPage } from './components/ReportsPage'
import MonitoringPage from "./components/MonitoringPage";
import { ChatbotButton } from './components/ChatbotButton'
import { MedicationManagementPage } from './components/MedicationManagementPage'

type Page =
  | 'monitoring'
  | 'overview'
  | 'patients'
  | 'reports'
  | 'notifications'
  | 'settings'
  | 'patient-detail'
  | 'medications'

export default function App() {
  const [showHomePage, setShowHomePage] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] =
    useState<'doctor' | 'nurse' | 'receptionist' | null>(null)
  const [selectedRole, setSelectedRole] =
    useState<'doctor' | 'nurse' | 'receptionist' | null>(null)

  const [currentPage, setCurrentPage] = useState<Page>('monitoring')
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null)

  const handleNavigateToLogin = (role?: 'doctor' | 'nurse' | 'receptionist') => {
    setShowHomePage(false)
    if (role) setSelectedRole(role)
  }

  // 🔥 FIXED LOGIN FLOW
  const handleLogin = (role: 'doctor' | 'nurse' | 'receptionist') => {
    setUserRole(role)
    setIsLoggedIn(true)
    setShowHomePage(false)
    setCurrentPage('monitoring') // ✅ always monitoring first
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    setCurrentPage('monitoring')
    setSelectedPatientId(null)
    setShowHomePage(true)
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page)
    if (page !== 'patient-detail') setSelectedPatientId(null)
  }

  const handleSelectPatient = (patientId: string) => {
    setSelectedPatientId(patientId)
    setCurrentPage('patient-detail')
  }

  const handleBackFromPatient = () => {
    setSelectedPatientId(null)
    setCurrentPage('patients')
  }

  if (showHomePage) {
    return <HomePage onNavigateToLogin={handleNavigateToLogin} />
  }

  if (!isLoggedIn || !userRole) {
    return (
      <LoginPage
        onLogin={handleLogin}
        selectedRole={selectedRole}
        onBackToHome={() => setShowHomePage(true)}
      />
    )
  }

  if (userRole === 'receptionist') {
    return <ReceptionistDashboard onLogout={handleLogout} />
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        userRole={userRole}
      />

      <main className="lg:ml-64 min-h-screen">
        <div className="p-4 lg:p-8 pt-20 lg:pt-8">

          {currentPage === 'monitoring' && <MonitoringPage />}

          {currentPage === 'overview' && (
            <>
              {userRole === 'doctor' && <DoctorDashboard />}
              {userRole === 'nurse' && <NurseDashboard />}
            </>
          )}

          {currentPage === 'patients' && (
            <PatientsPage onSelectPatient={handleSelectPatient} />
          )}

          {currentPage === 'patient-detail' && selectedPatientId && (
            <>
              {userRole === 'doctor' && (
                <PatientDetailDoctor
                  patientId={selectedPatientId}
                  onBack={handleBackFromPatient}
                />
              )}
              {userRole === 'nurse' && (
                <PatientDetailNurse
                  patientId={selectedPatientId}
                  onBack={handleBackFromPatient}
                />
              )}
            </>
          )}

          {currentPage === 'medications' && (
            <MedicationManagementPage userRole={userRole} />
          )}

          {currentPage === 'reports' && <ReportsPage />}

          {currentPage === 'notifications' && <NotificationsPage />}

          {currentPage === 'settings' && (
            <SettingsPage userRole={userRole} onLogout={handleLogout} />
          )}
        </div>
      </main>

      <ChatbotButton />
    </div>
  )
}
