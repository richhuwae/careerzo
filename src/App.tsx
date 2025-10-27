import React, { useState } from 'react';
import { Moon, Sun, Globe } from 'lucide-react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import JobTracker from './components/JobTracker';
import JobDiscovery from './components/JobDiscovery';
import AIAssistant from './components/AIAssistant';
import Insights from './components/Insights';
import CareerZoLogo from './components/CareerZoLogo';
import { ApplicationProvider } from './utils/ApplicationContext';

type Page = 'onboarding' | 'dashboard' | 'jobTracker' | 'jobDiscovery' | 'aiAssistant' | 'insights';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('onboarding');
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<'en' | 'fr'>('en');

  const toggleTheme = () => setIsDark(!isDark);
  const toggleLang = () => setLang(lang === 'en' ? 'fr' : 'en');

  const renderPage = () => {
    switch (currentPage) {
      case 'onboarding':
        return <Onboarding onGetStarted={() => setCurrentPage('dashboard')} lang={lang} onLanguageToggle={toggleLang} />;
      case 'dashboard':
        return <Dashboard lang={lang} />;
      case 'jobTracker':
        return <JobTracker lang={lang} />;
      case 'jobDiscovery':
        return <JobDiscovery lang={lang} />;
      case 'aiAssistant':
        return <AIAssistant lang={lang} />;
      case 'insights':
        return <Insights lang={lang} />;
      default:
        return <Dashboard lang={lang} />;
    }
  };

  return (
    <ApplicationProvider>
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      {/* Navigation */}
      {currentPage !== 'onboarding' && (
        <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl ${
          isDark ? 'bg-white/5' : 'bg-white/40'
        } border-b ${isDark ? 'border-white/10' : 'border-white/30'}`}>
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <button onClick={() => setCurrentPage('onboarding')} className="hover:opacity-80 transition-opacity">
                  <CareerZoLogo size="sm" />
                </button>
                <div className="flex gap-3">
                  {[
                    { id: 'dashboard', label: lang === 'en' ? 'Dashboard' : 'Tableau de bord' },
                    { id: 'jobTracker', label: lang === 'en' ? 'Job Tracker' : 'Suivi des emplois' },
                    { id: 'jobDiscovery', label: lang === 'en' ? 'Job Discovery' : 'Découverte' },
                    { id: 'aiAssistant', label: lang === 'en' ? 'AI Assistant' : 'Assistant IA' },
                    { id: 'insights', label: lang === 'en' ? 'Insights' : 'Analyses' }
                  ].map((page) => (
                    <button
                      key={page.id}
                      onClick={() => setCurrentPage(page.id as Page)}
                      className={`px-5 py-2.5 rounded-xl transition-all duration-300 backdrop-blur-sm border ${
                        currentPage === page.id
                          ? isDark
                            ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 border-transparent scale-105'
                            : 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white shadow-lg shadow-purple-400/50 border-transparent scale-105'
                          : isDark
                          ? 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white border-white/20 hover:shadow-md'
                          : 'bg-white/50 text-gray-700 hover:bg-white/80 hover:text-gray-900 border-white/60 hover:shadow-md'
                      }`}
                    >
                      {page.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleLang}
                  className={`p-2.5 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:shadow-md ${
                    isDark ? 'bg-white/10 text-white hover:bg-white/20 border-white/20' : 'bg-white/50 text-gray-900 hover:bg-white/80 border-white/60'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                </button>
                <button
                  onClick={toggleTheme}
                  className={`p-2.5 rounded-xl backdrop-blur-sm border transition-all duration-300 hover:shadow-md ${
                    isDark ? 'bg-white/10 text-white hover:bg-white/20 border-white/20' : 'bg-white/50 text-gray-900 hover:bg-white/80 border-white/60'
                  }`}
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        </nav>
      )}



      {/* Page Content */}
      <div className={currentPage !== 'onboarding' ? 'pt-20' : ''}>
        {renderPage()}
      </div>

      {/* Footer - Only show on non-onboarding pages */}
      {currentPage !== 'onboarding' && (
        <footer className={`py-6 text-center ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
          <p>© 2025 CareerZo Labs. All rights reserved.</p>
        </footer>
      )}
    </div>
    </ApplicationProvider>
  );
}
