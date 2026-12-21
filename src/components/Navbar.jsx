import React from 'react';
import { BookOpen, Award, Flame, BrainCircuit, FileText, CheckCircle2, Target, GraduationCap, Download, BarChart3 } from 'lucide-react';

export default function Navbar({ progressPercent, streak, currentView, setView, onDownloadPdf }) {
  return (
    <header className="navbar-header">
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366F1 0%, #4338CA 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)'
        }}>
          <BrainCircuit size={20} color="#FFFFFF" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F9FAFB', margin: 0, whiteSpace: 'nowrap' }}>
            Tutor FING <span style={{ fontSize: '0.72rem', padding: '2px 7px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.2)', color: '#818CF8', border: '1px solid rgba(99, 102, 241, 0.3)' }}>Udelar</span>
          </h1>
          <p className="navbar-brand-sub" style={{ fontSize: '0.72rem', color: '#9CA3AF', margin: 0, whiteSpace: 'nowrap' }}>Preparación Cálculo I & Gal 1</p>
        </div>
      </div>

      {/* Quick Nav / Linear Progression */}
      <div className="navbar-nav">
        <button
          onClick={() => setView('diagnostic')}
          className={currentView === 'diagnostic' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
        >
          <CheckCircle2 size={16} color="#10B981" /> 1. Diagnóstico inicial
        </button>

        <button
          onClick={() => setView('learn')}
          className={currentView === 'learn' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
        >
          <BookOpen size={16} /> 2. Aprender
        </button>

        <button
          onClick={() => setView('patterns')}
          className={currentView === 'patterns' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem', borderColor: currentView === 'patterns' ? '#F59E0B' : 'rgba(245, 158, 11, 0.3)', color: currentView === 'patterns' ? '#FFFFFF' : '#FBBF24' }}
        >
          <Flame size={16} color="#F59E0B" /> 3. ⚡ Patrones PI
        </button>

        <button
          onClick={() => setView('adaptive')}
          className={currentView === 'adaptive' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem', borderColor: currentView === 'adaptive' ? '#10B981' : 'rgba(16, 185, 129, 0.3)', color: currentView === 'adaptive' ? '#FFFFFF' : '#34D399' }}
        >
          <Target size={16} color="#34D399" /> 4. 🎯 Dominio Adaptativo
        </button>

        <button
          onClick={() => setView('prerequisites')}
          className={currentView === 'prerequisites' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem', borderColor: currentView === 'prerequisites' ? '#818CF8' : 'rgba(99, 102, 241, 0.3)', color: currentView === 'prerequisites' ? '#FFFFFF' : '#818CF8' }}
        >
          <BrainCircuit size={16} color="#818CF8" /> 5. 🧠 Reflejos
        </button>

        <button
          onClick={() => setView('exam')}
          className={currentView === 'exam' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem' }}
        >
          <FileText size={16} color="#F59E0B" /> 6. Exámenes FING
        </button>

        <button
          onClick={() => setView('post-study')}
          className={currentView === 'post-study' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem', borderColor: currentView === 'post-study' ? '#10B981' : 'rgba(16, 185, 129, 0.35)', color: currentView === 'post-study' ? '#FFFFFF' : '#34D399' }}
        >
          <GraduationCap size={16} color="#34D399" /> 7. Prueba Final (25)
        </button>

        <button
          onClick={() => setView('evolution')}
          className={currentView === 'evolution' ? 'btn-primary' : 'btn-secondary'}
          style={{ padding: '8px 12px', fontSize: '0.82rem', borderColor: currentView === 'evolution' ? '#6366F1' : 'rgba(99, 102, 241, 0.35)', color: currentView === 'evolution' ? '#FFFFFF' : '#A5B4FC' }}
        >
          <BarChart3 size={16} color="#A5B4FC" /> Mi Evolución
        </button>
      </div>

      {/* Progress Metrics */}
      <div className="navbar-metrics">
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#F59E0B', fontWeight: 600, fontSize: '0.85rem' }}>
          <Flame size={16} />
          <span>{streak}d</span>
        </div>

        <div className="navbar-progress-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#9CA3AF', marginBottom: '4px' }}>
            <span>Progreso</span>
            <span style={{ fontWeight: 600, color: '#818CF8' }}>{progressPercent}%</span>
          </div>
          <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #6366F1 0%, #10B981 100%)',
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>

        <button
          onClick={onDownloadPdf}
          title="Descargar informe PDF con tu avance real hasta este momento"
          className="btn-secondary"
          style={{ padding: '7px 12px', fontSize: '0.8rem', borderColor: 'rgba(129, 140, 248, 0.4)', color: '#C7D2FE', whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          <Download size={15} color="#818CF8" /> PDF Avance
        </button>
      </div>
    </header>
  );
}
