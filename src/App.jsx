import { useState, useCallback } from 'react'
import { useWorkoutData } from './hooks/useWorkoutData'
import Nav from './components/Nav'
import Dashboard from './components/Dashboard'
import ExerciseLibrary from './components/ExerciseLibrary'
import WorkoutPlans from './components/WorkoutPlans'
import ActiveWorkout from './components/ActiveWorkout'
import History from './components/History'

export default function App() {
  const [view, setView] = useState('dashboard')
  const {
    plans, history, activeWorkout,
    startWorkout, updateSet, addSet, removeSet, addExerciseToWorkout,
    finishWorkout, discardWorkout,
    createPlan, updatePlan, deletePlan, deleteHistoryEntry,
  } = useWorkoutData()

  const handleStartWorkout = useCallback((plan) => {
    startWorkout(plan)
    setView('active')
  }, [startWorkout])

  const handleFinish = useCallback(() => {
    finishWorkout()
    setView('dashboard')
  }, [finishWorkout])

  const handleDiscard = useCallback(() => {
    discardWorkout()
    setView('dashboard')
  }, [discardWorkout])

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {view === 'dashboard' && (
        <Dashboard
          history={history}
          plans={plans}
          onStartWorkout={handleStartWorkout}
          hasActiveWorkout={!!activeWorkout}
          onResumeWorkout={() => setView('active')}
        />
      )}

      {view === 'exercises' && <ExerciseLibrary />}

      {view === 'workouts' && (
        <WorkoutPlans
          plans={plans}
          onStartWorkout={handleStartWorkout}
          onCreate={createPlan}
          onUpdate={updatePlan}
          onDelete={deletePlan}
        />
      )}

      {view === 'active' && activeWorkout && (
        <ActiveWorkout
          workout={activeWorkout}
          onUpdateSet={updateSet}
          onAddSet={addSet}
          onRemoveSet={removeSet}
          onAddExercise={addExerciseToWorkout}
          onFinish={handleFinish}
          onDiscard={handleDiscard}
        />
      )}

      {view === 'history' && (
        <History history={history} onDelete={deleteHistoryEntry} />
      )}

      <Nav
        view={view}
        setView={setView}
        hasActiveWorkout={!!activeWorkout}
      />
    </div>
  )
}
