import React, { useState, useEffect } from 'react';
import { generateExam } from './services/geminiService';
import { ExamData } from './types';
import { LoadingScreen } from './components/LoadingScreen';
import { ListeningSection } from './components/ListeningSection';
import { ReadingSection } from './components/ReadingSection';
import { GrammarSection } from './components/GrammarSection';
import { WritingSection } from './components/WritingSection';
import { SpeakingSection } from './components/SpeakingSection';
import { Headphones, BookOpen, PenTool, Edit3, Mic, RotateCcw, GraduationCap } from 'lucide-react';

const TABS = [
  { id: 'listening', label: 'Comprensión Auditiva', icon: Headphones },
  { id: 'reading', label: 'Comprensión de Lectura', icon: BookOpen },
  { id: 'grammar', label: 'Uso de la Lengua', icon: PenTool },
  { id: 'writing', label: 'Expresión Escrita', icon: Edit3 },
  { id: 'speaking', label: 'Expresión Oral', icon: Mic },
];

export default function App() {
  const [examData, setExamData] = useState<ExamData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listening');
  const [error, setError] = useState<string | null>(null);

  const fetchExam = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateExam();
      setExamData(data);
    } catch (err) {
      setError("Error al generar el examen. Verifica tu configuración de API o intenta de nuevo más tarde.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExam();
  }, []);

  if (loading) {
    return <LoadingScreen message="El Agente IA 'Evaluador ELE B2' está creando tu examen personalizado..." />;
  }

  if (error || !examData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-600">
        <div className="text-center space-y-4 max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
           <h2 className="text-xl font-bold text-red-600">Ocurrió un error</h2>
           <p>{error}</p>
           <button 
             onClick={fetchExam}
             className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-800 transition-colors"
           >
             Reintentar
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
            
            {/* Top Left: Branding & Contact */}
            <div className="flex flex-col items-start mb-2 sm:mb-0">
              <div className="flex items-center gap-2 mb-1">
                <div className="bg-primary text-white p-1.5 rounded-lg shadow-sm">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h1 className="text-xl font-bold text-slate-800 leading-none">
                  Evaluador ELE <span className="text-primary font-light">B2</span>
                </h1>
              </div>
              <div className="flex flex-col leading-tight pl-1">
                <span className="text-sm font-bold text-slate-700">Prof. Luis González</span>
                <span className="text-xs text-slate-500 font-mono font-medium tracking-wide">(31) 9 9954 9579</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                {/* Navigation Tabs - Desktop/Tablet */}
                <nav className="hidden md:flex space-x-1 overflow-x-auto scrollbar-hide">
                    {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`
                            flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all
                            ${isActive 
                            ? 'bg-blue-50 text-primary shadow-sm ring-1 ring-blue-100' 
                            : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                            }
                        `}
                        >
                        <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                        {tab.label}
                        </button>
                    );
                    })}
                </nav>

                <div className="flex items-center gap-3 ml-auto md:ml-0">
                  <button 
                  onClick={fetchExam} 
                  className="text-xs flex items-center gap-1 text-slate-500 hover:text-primary transition-colors border border-slate-200 rounded-full px-3 py-1 hover:bg-slate-50"
                  title="Generar nuevo examen"
                  >
                  <RotateCcw className="w-3 h-3" /> Nuevo
                  </button>

                  <img 
                    src="https://i.postimg.cc/Y0YgR4SD/logo.png" 
                    alt="Logo" 
                    className="h-12 w-auto object-contain" 
                  />
                </div>
            </div>
          </div>
          
          {/* Navigation Tabs - Mobile (Scrollable below header) */}
          <nav className="md:hidden flex space-x-1 overflow-x-auto pb-2 scrollbar-hide mt-1 border-t border-slate-100 pt-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors border-b-2
                    ${isActive 
                      ? 'border-primary text-primary' 
                      : 'border-transparent text-slate-500'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {activeTab === 'listening' && <ListeningSection tasks={examData.listening} />}
        {activeTab === 'reading' && <ReadingSection tasks={examData.reading} />}
        {activeTab === 'grammar' && <GrammarSection data={examData.grammar} />}
        {activeTab === 'writing' && <WritingSection tasks={examData.writing} />}
        {activeTab === 'speaking' && <SpeakingSection data={examData.speaking} />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm border-t border-slate-800">
        <p>© {new Date().getFullYear()} Prof. Luis González - Evaluador ELE B2</p>
        <p className="mt-1 text-slate-600">Potenciado por Google Gemini AI</p>
      </footer>
    </div>
  );
}