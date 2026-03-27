import { useState, useEffect } from 'react';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import FinancialInputs from './components/FinancialInputs';
import ScenarioCard from './components/ScenarioCard';
import ProjectionChart from './components/ProjectionChart';
import InsightPanel from './components/InsightPanel';
import { FinancialInputs as FinancialInputsType, ScenarioType, ScenarioResult } from './types';
import { calculateScenarioProjection } from './utils/calculations';
import { supabase } from './lib/supabase';
import { BarChart3 } from 'lucide-react';

const scenarios: ScenarioType[] = [
  {
    id: 'spend',
    name: 'Spend',
    description: 'Buy iPhone on EMI',
    type: 'spend',
    icon: 'credit-card'
  },
  {
    id: 'invest',
    name: 'Invest',
    description: 'Monthly SIP',
    type: 'invest',
    icon: 'trending-up'
  },
  {
    id: 'save',
    name: 'Save',
    description: 'Safe Saving Mode',
    type: 'save',
    icon: 'landmark'
  }
];

function App() {
  const [inputs, setInputs] = useState<FinancialInputsType>({
    monthlySalary: 50000,
    monthlyExpenses: 30000,
    loanAmount: 500000,
    interestRate: 10,
    timePeriodYears: 5
  });

  const [selectedScenario, setSelectedScenario] = useState<'spend' | 'invest' | 'save'>('spend');
  const [showComparison, setShowComparison] = useState(true);
  const [result, setResult] = useState<ScenarioResult | null>(null);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [user, setUser] = useState<{ email?: string | null } | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const calculatedResult = calculateScenarioProjection(inputs, selectedScenario);
    setResult(calculatedResult);
  }, [inputs, selectedScenario]);

  useEffect(() => {
    const fetchSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
    };

    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === 'SIGNED_IN') {
        setStatusMessage(`Signed in as ${session?.user?.email ?? ''}`);
      }
      if (event === 'SIGNED_OUT') {
        setStatusMessage('Signed out successfully.');
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const openAuthModal = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const handleSignOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setStatusMessage(error.message);
    }
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header
        userEmail={user?.email ?? null}
        onSignIn={() => openAuthModal('signin')}
        onSignUp={() => openAuthModal('signup')}
        onSignOut={handleSignOut}
      />

      <AuthModal
        open={authModalOpen}
        mode={authMode}
        onClose={closeAuthModal}
        onToggleMode={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
        onSuccess={(message) => {
          setStatusMessage(message);
          setAuthModalOpen(false);
        }}
      />

      {statusMessage && (
        <div className="fixed top-24 right-4 z-50 rounded-lg border border-teal-400 bg-teal-500/90 px-4 py-2 text-sm text-white shadow-lg">
          {statusMessage}
        </div>
      )}

      <main className="pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3">
              <FinancialInputs inputs={inputs} onChange={setInputs} />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50">
                <h2 className="text-xl font-bold text-white mb-4">
                  2. Future Simulation & Scenarios
                </h2>
                <p className="text-gray-300 mb-4">Choose a Scenario:</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {scenarios.map((scenario) => (
                    <ScenarioCard
                      key={scenario.id}
                      scenario={scenario}
                      isSelected={selectedScenario === scenario.type}
                      onClick={() => setSelectedScenario(scenario.type)}
                    />
                  ))}
                </div>
              </div>

              {result && (
                <div className="relative">
                  <div className="absolute top-6 right-6 z-10 flex items-center space-x-3">
                    <span className="text-sm text-gray-400">Compare Scenarios</span>
                    <button
                      onClick={() => setShowComparison(!showComparison)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        showComparison ? 'bg-teal-500' : 'bg-gray-600'
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                          showComparison ? 'translate-x-6' : 'translate-x-0.5'
                        }`}
                      ></div>
                    </button>
                  </div>
                  <ProjectionChart
                    projectionData={result.projectionData}
                    baselineData={result.baselineData}
                    showComparison={showComparison}
                    scenarioName={scenarios.find((s) => s.type === selectedScenario)?.name || ''}
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-3">
              {result && (
                <InsightPanel
                  result={result}
                  scenarioType={selectedScenario}
                  timePeriod={inputs.timePeriodYears}
                />
              )}
            </div>
          </div>

          <div className="mt-12 bg-gradient-to-r from-teal-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl p-8 border border-teal-500/30">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <BarChart3 className="text-teal-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Smart Financial Planning Made Easy
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  FinTwin helps you visualize your financial future by simulating different scenarios.
                  Compare spending decisions, investment opportunities, and saving strategies to make
                  informed choices. Our AI-powered insights guide you toward better financial health
                  and long-term wealth creation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #14b8a6;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(20, 184, 166, 0.5);
          transition: all 0.2s;
        }

        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 15px rgba(20, 184, 166, 0.8);
        }

        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #14b8a6;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(20, 184, 166, 0.5);
          transition: all 0.2s;
        }

        input[type="range"]::-moz-range-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 0 15px rgba(20, 184, 166, 0.8);
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}

export default App;
