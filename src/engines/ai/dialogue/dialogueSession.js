// Administración de sesiones de diálogo socrático en memoria por exerciseId (Fase 5.4)

export function createDialogueSessionStore() {
  return {
    byExerciseId: {}
  };
}

export function getExerciseDialogue(store, exerciseId) {
  if (!store || !exerciseId) return null;
  return store.byExerciseId?.[exerciseId] || null;
}

export function saveExerciseDialogue(store, exerciseId, session) {
  return {
    ...store,
    byExerciseId: {
      ...(store?.byExerciseId || {}),
      [exerciseId]: session
    }
  };
}
