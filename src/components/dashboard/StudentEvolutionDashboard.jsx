import React, { useMemo, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { buildStudentEvolutionViewModel } from '../../engines/evaluation/dashboard/dashboardViewModel';
import { resolveNavigation, NAVIGATION_DECISIONS } from '../../navigation/navigationResolver';
import ReadinessOverview from './ReadinessOverview';
import LearningDimensions from './LearningDimensions';
import CompetencyStatusList from './CompetencyStatusList';
import RecommendedNextAction from './RecommendedNextAction';

export default function StudentEvolutionDashboard({
  studentId = 'local-student',
  completedTopics = [],
  onNavigate
}) {
  const [navigationFeedback, setNavigationFeedback] = useState(null);

  const vm = useMemo(
    () => buildStudentEvolutionViewModel({ studentId, completedTopics }),
    [studentId, completedTopics]
  );

  const handleDispatchNavigation = (payload) => {
    const resolved = resolveNavigation({
      ...payload,
      completedTopics
    });

    if (
      resolved.decision === NAVIGATION_DECISIONS.PREREQUISITE_BLOCKED ||
      resolved.decision === NAVIGATION_DECISIONS.DESTINATION_NOT_FOUND
    ) {
      setNavigationFeedback(resolved.reason);
      return;
    }

    setNavigationFeedback(null);
    if (onNavigate) {
      onNavigate(resolved);
    }
  };

  return (
    <div className="animate-fade-in" style={{ padding: '32px 24px', maxWidth: '1040px', margin: '0 auto' }}>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#A5B4FC', fontWeight: 700, fontSize: '0.82rem', marginBottom: '8px', background: 'rgba(99, 102, 241, 0.15)', padding: '5px 12px', borderRadius: '999px' }}>
          <BarChart3 size={16} /> Centro de Orientación Académica
        </div>
        <h1 style={{ margin: '0 0 6px', fontSize: '1.85rem', fontWeight: 800, color: '#F9FAFB' }}>
          Mi Evolución Matemática
        </h1>
        <p style={{ margin: 0, fontSize: '0.96rem', color: '#9CA3AF' }}>
          Evidencia real de dominio, retención y transferencia por competencia de la Prueba Inicial.
        </p>
      </div>

      <ReadinessOverview
        overall={vm.overall}
        evidenceCoverage={vm.evidenceCoverage}
        lastUpdatedAt={vm.lastUpdatedAt}
      />

      <LearningDimensions dimensions={vm.dimensions} />

      <div style={{ marginBottom: '22px' }}>
        <RecommendedNextAction
          recommendation={vm.primaryRecommendation}
          navigationFeedback={navigationFeedback}
          onExecuteRecommendation={(rec) =>
            handleDispatchNavigation({
              exerciseId: rec.exerciseId,
              competencyId: rec.competencyId,
              source: rec.source,
              reason: rec.reason
            })
          }
        />
      </div>

      <CompetencyStatusList
        competencies={vm.competencies}
        onSelectCompetency={(comp) =>
          handleDispatchNavigation({
            competencyId: comp.competencyId,
            source: 'COMPETENCY_LIST',
            reason: comp.justification
          })
        }
      />
    </div>
  );
}
