import { Bell, Menu, LogOut } from 'lucide-react';

interface HeaderProps {
  userEmail?: string | null;
  onSignIn: () => void;
  onSignUp: () => void;
  onSignOut: () => void;
}

export default function Header({ userEmail, onSignIn, onSignUp, onSignOut }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-12">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">FinTwin</h1>
                <p className="text-xs text-gray-400">Financial Digital Twin Simulator</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-teal-400 font-medium hover:text-teal-300 transition-colors">
                Home
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Features
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contact Us
              </a>
            </nav>
          </div>

          <div className="flex items-center space-x-6">
            {userEmail ? (
              <>
                <span className="text-gray-300 hidden md:inline">Signed in as <strong>{userEmail}</strong></span>
                <button
                  onClick={onSignOut}
                  className="flex items-center gap-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-100 rounded-lg transition-colors"
                  type="button"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={onSignIn}
                  className="text-teal-400 hover:text-teal-300 font-medium transition-colors hidden md:block"
                  type="button"
                >
                  Sign In
                </button>
                <button
                  onClick={onSignUp}
                  className="px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-medium transition-all hover:scale-105 hidden md:block"
                  type="button"
                >
                  Sign Up
                </button>
              </>
            )}

            <button className="relative p-2 text-gray-400 hover:text-white transition-colors" type="button">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-teal-500 rounded-full"></span>
            </button>

            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 cursor-pointer hover:scale-105 transition-transform" />

            <button className="md:hidden p-2 text-gray-400 hover:text-white" type="button">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
