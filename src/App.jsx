import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import TheoryLesson from './components/TheoryLesson';
import ExercisePractice from './components/ExercisePractice';
import DiagnosticTest from './components/DiagnosticTest';
import ExamSimulator from './components/ExamSimulator';
import FastPatternsView from './components/FastPatternsView';
import PrerequisitesView from './components/PrerequisitesView';
import AdaptiveMasteryView from './components/AdaptiveMasteryView';
import PostStudyTest from './components/PostStudyTest';
import StudentEvolutionDashboard from './components/dashboard/StudentEvolutionDashboard';
import { CURRICULUM } from './data/curriculum';
import {
  fetchAuthStatus,
  fetchCloudProgress,
  saveCloudProgress,
  logoutUser
} from './lib/cloudSync';
import { downloadRealProgressPdf } from './lib/progressReportPdf';

export default function App() {
  const [currentView, setView] = useState('learn'); // 'learn' | 'patterns' | 'diagnostic' | 'exam'
  const [requestedAdaptivePatternId, setRequestedAdaptivePatternId] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(CURRICULUM[0].topics[0]);
  const [mode, setMode] = useState('theory'); // 'theory' | 'practice'
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const saved = localStorage.getItem('fing_completed_topics');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  const [streak, setStreak] = useState(1);
  const [user, setUser] = useState(null);
  const [authConfigured, setAuthConfigured] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [requestedExerciseId, setRequestedExerciseId] = useState(null);
  const [cameFromEvolution, setCameFromEvolution] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const status = await fetchAuthStatus();
      if (!active) return;
      setAuthConfigured(!!status.configured);
      setUser(status.user || null);

      if (status.user) {
        const cloud = await fetchCloudProgress();
        if (!active || !cloud) return;

        setCompletedTopics((local) => {
          const merged = Array.from(new Set([...local, ...(cloud.completedTopics || [])]));
          try {
            localStorage.setItem('fing_completed_topics', JSON.stringify(merged));
          } catch {}
          if (merged.length > (cloud.completedTopics || []).length) {
            saveCloudProgress({ completedTopics: merged });
          }
          return merged;
        });

        if (cloud.streak) setStreak(cloud.streak);
        try {
          if (cloud.lastPostStudyIds?.length) {
            localStorage.setItem('fing_last_post_study_ids', JSON.stringify(cloud.lastPostStudyIds));
          }
          if (cloud.postStudyHistory?.length) {
            localStorage.setItem('fing_post_study_history', JSON.stringify(cloud.postStudyHistory));
          }
        } catch {}
      }
    })();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('fing_completed_topics', JSON.stringify(completedTopics));
    } catch (e) {}
    if (user) {
      saveCloudProgress({ completedTopics }).then((res) => {
        if (res?.streak) setStreak(res.streak);
      });
    }
  }, [completedTopics, user]);

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
  };

  // Calculate total topics across curriculum
  const totalTopicsCount = CURRICULUM.reduce((acc, lvl) => acc + lvl.topics.length, 0);
  const progressPercent = Math.round((completedTopics.length / totalTopicsCount) * 100);

  // Find level of selected topic
  const currentLevel = CURRICULUM.find(lvl => lvl.topics.some(t => t.id === selectedTopic?.id)) || CURRICULUM[0];

  const handleCompleteTopic = (topicId) => {
    if (!completedTopics.includes(topicId)) {
      setCompletedTopics(prev => [...prev, topicId]);
    }
    setMode('theory');
  };

  const handleFinishDiagnostic = (recommendedLevelId, targetMode = 'theory') => {
    const targetLvl = CURRICULUM.find(l => l.id === recommendedLevelId) || CURRICULUM[0];
    if (targetLvl && targetLvl.topics[0]) {
      setSelectedTopic(targetLvl.topics[0]);
    }
    setView('learn');
    setMode(targetMode);
  };

  const handleCentralizedNavigate = (resolved) => {
    if (!resolved?.target?.topic) return;
    setSelectedTopic(resolved.target.topic);
    setRequestedExerciseId(resolved.target.exerciseId || null);
    setCameFromEvolution(true);
    setView('learn');
    setMode('practice');
    setMobileSidebarOpen(false);
  };

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <Navbar
        progressPercent={progressPercent}
        streak={streak}
        currentView={currentView}
        setView={(v) => {
          setView(v);
          setMobileSidebarOpen(false);
        }}
        onDownloadPdf={() => downloadRealProgressPdf({ completedTopics, streak })}
      />

      {/* Mobile Topics Bar (visible only < 901px in learn mode) */}
      {currentView === 'learn' && (
        <div className="mobile-topics-bar">
          <button
            onClick={() => setMobileSidebarOpen(true)}
            className="btn-secondary"
            style={{ padding: '7px 12px', fontSize: '0.82rem' }}
          >
            <Menu size={16} color="#818CF8" /> Temas ({completedTopics.length}/{totalTopicsCount})
          </button>
          <span style={{ fontSize: '0.78rem', color: '#9CA3AF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '55%' }}>
            {selectedTopic?.title}
          </span>
        </div>
      )}

      {/* Main Container */}
      <div className={`app-body ${currentView === 'learn' ? 'with-sidebar' : ''}`}>
        {currentView === 'learn' && mobileSidebarOpen && (
          <div className="sidebar-backdrop" onClick={() => setMobileSidebarOpen(false)} />
        )}

        {/* Sidebar (only in learn mode) */}
        {currentView === 'learn' && (
          <Sidebar
            selectedTopic={selectedTopic}
            setSelectedTopic={(t) => {
              setSelectedTopic(t);
              setMode('theory');
              setMobileSidebarOpen(false);
            }}
            completedTopics={completedTopics}
            currentLevelId={currentLevel.id}
            isOpen={mobileSidebarOpen}
            onClose={() => setMobileSidebarOpen(false)}
          />
        )}

        {/* Content Area */}
        <main className="app-main">
          {currentView === 'learn' && (
            <>
              {mode === 'theory' ? (
                <TheoryLesson
                  topic={selectedTopic}
                  levelInfo={currentLevel}
                  onStartPractice={() => setMode('practice')}
                />
              ) : (
                <ExercisePractice
                  topic={selectedTopic}
                  levelId={currentLevel?.id}
                  requestedExerciseId={requestedExerciseId}
                  onReturnToEvolution={cameFromEvolution ? () => {
                    setCameFromEvolution(false);
                    setRequestedExerciseId(null);
                    setView('evolution');
                  } : null}
                  onCompleteTopic={handleCompleteTopic}
                  onBackToTheory={() => setMode('theory')}
                />
              )}
            </>
          )}

          {currentView === 'adaptive' && (
            <AdaptiveMasteryView requestedPatternId={requestedAdaptivePatternId} />
          )}

          {currentView === 'patterns' && (
            <FastPatternsView
              onPracticePattern={(adaptivePatternId) => {
                setRequestedAdaptivePatternId(adaptivePatternId);
                setView('adaptive');
              }}
            />
          )}

          {currentView === 'prerequisites' && (
            <PrerequisitesView />
          )}

          {currentView === 'diagnostic' && (
            <DiagnosticTest onFinishDiagnostic={handleFinishDiagnostic} />
          )}

          {currentView === 'exam' && (
            <ExamSimulator />
          )}

          {currentView === 'post-study' && (
            <PostStudyTest
              completedTopicsCount={completedTopics.length}
              totalTopicsCount={totalTopicsCount}
              onGoToLevel={handleFinishDiagnostic}
            />
          )}

          {currentView === 'evolution' && (
            <StudentEvolutionDashboard
              completedTopics={completedTopics}
              onNavigate={handleCentralizedNavigate}
            />
          )}
        </main>
      </div>
    </div>
  );
}
