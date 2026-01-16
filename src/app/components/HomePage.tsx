import { useState } from 'react';
import { 
  ArrowRight,
  Stethoscope,
  Activity,
  FileText,
  ChevronDown,
  Database,
  LogIn,
  Shield,
  User,
} from 'lucide-react';

interface HomePageProps {
  onNavigateToLogin: (role?: 'doctor' | 'nurse' | 'receptionist') => void;
}

export function HomePage({ onNavigateToLogin }: HomePageProps) {
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);

  return (
  <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 relative flex flex-col">

      {/* Overlay for subtle texture */}
      <div className="absolute inset-0 bg-white/40"></div>
      
      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#0F172A]">Clinexia</h1>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <button className="text-sm font-semibold text-[#64748B] hover:text-green-600 transition-colors">
                About
              </button>
              <button className="text-sm font-semibold text-[#64748B] hover:text-green-600 transition-colors">
                Contact
              </button>
              <button className="text-sm font-semibold text-[#64748B] hover:text-green-600 transition-colors">
                Help
              </button>
              <div className="relative">
                {/* Login button removed */}
                {showLoginDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <button
                      onClick={() => { onNavigateToLogin('doctor'); setShowLoginDropdown(false); }}
                      className="w-full text-left px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-green-50 transition-colors flex items-center gap-2"
                    >
                      <Stethoscope className="w-4 h-4 text-green-600" />
                      Login as Doctor
                    </button>
                    <button
                      onClick={() => { onNavigateToLogin('nurse'); setShowLoginDropdown(false); }}
                      className="w-full text-left px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-purple-50 transition-colors border-t border-gray-100 flex items-center gap-2"
                    >
                      <Activity className="w-4 h-4 text-purple-600" />
                      Login as Nurse
                    </button>
                    <button
                      onClick={() => { onNavigateToLogin('receptionist'); setShowLoginDropdown(false); }}
                      className="w-full text-left px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-blue-50 transition-colors border-t border-gray-100 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-blue-600" />
                      Login as Receptionist
                    </button>
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden relative">
              <button
                onClick={() => setShowLoginDropdown(!showLoginDropdown)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold shadow-lg"
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
              {showLoginDropdown && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">
                  <button
                    onClick={() => { onNavigateToLogin('doctor'); setShowLoginDropdown(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-green-50 transition-colors flex items-center gap-2"
                  >
                    <Stethoscope className="w-4 h-4 text-green-600" />
                    Login as Doctor
                  </button>
                  <button
                    onClick={() => { onNavigateToLogin('nurse'); setShowLoginDropdown(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-purple-50 transition-colors border-t border-gray-100 flex items-center gap-2"
                  >
                    <Activity className="w-4 h-4 text-purple-600" />
                    Login as Nurse
                  </button>
                  <button
                    onClick={() => { onNavigateToLogin('receptionist'); setShowLoginDropdown(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-[#0F172A] hover:bg-blue-50 transition-colors border-t border-gray-100 flex items-center gap-2"
                  >
                    <User className="w-4 h-4 text-blue-600" />
                    Login as Receptionist
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16 w-full">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <div className="animate-in fade-in slide-in-from-left-8 duration-700">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#0F172A] mb-6 leading-tight">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
                Clinexia
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-[#64748B] mb-8 leading-relaxed">
              Smart, role-based healthcare monitoring for hospitals
            </p>
            <button
              onClick={() => onNavigateToLogin()}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg"
            >
              Proceed to Login
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right Side - Medical Illustration */}
          <div className="animate-in fade-in slide-in-from-right-8 duration-700">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Image removed */}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white/90 backdrop-blur-sm border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-[#64748B] text-sm">
            <p className="mb-2">© 2025 Clinexia. All rights reserved.</p>
            <p>Smart healthcare management for modern hospitals</p>
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}