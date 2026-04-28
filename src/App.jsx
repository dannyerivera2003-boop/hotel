import { useState } from 'react'
import NavSidebar from './components/workout/NavSidebar'
import Dashboard from './components/workout/Dashboard'
import ProgramList from './components/workout/ProgramList'
import ProgramDetail from './components/workout/ProgramDetail'
import ActiveWorkout from './components/workout/ActiveWorkout'
import HistoryView from './components/workout/HistoryView'

export default function App() {
  const [view, setView] = useState('dashboard')
  const [selectedProgram, setSelectedProgram] = useState(null)
  const [activeWorkout, setActiveWorkout] = useState(null)

  function handleViewChange(newView) {
    setView(newView)
    setSelectedProgram(null)
  }

  function handleSelectProgram(program) {
    setSelectedProgram(program)
    setView('programs')
  }

  function handleStartWorkout(program, day) {
    setActiveWorkout({ program, day })
  }

  function handleFinishWorkout() {
    setActiveWorkout(null)
    setView('dashboard')
  }

  if (activeWorkout) {
    return <ActiveWorkout workout={activeWorkout} onFinish={handleFinishWorkout} />
  }

  function renderContent() {
    if (view === 'programs' && selectedProgram) {
      return (
        <ProgramDetail
          program={selectedProgram}
          onBack={() => setSelectedProgram(null)}
          onStartWorkout={handleStartWorkout}
        />
      )
    }
    if (view === 'programs') {
      return <ProgramList onSelectProgram={handleSelectProgram} />
    }
    if (view === 'history') {
      return <HistoryView />
    }
    return <Dashboard onStartWorkout={handleStartWorkout} />
  }

  return (
    <div className="flex h-screen overflow-hidden bg-cream-100">
      <NavSidebar view={view} onViewChange={handleViewChange} />
      <main className="flex-1 overflow-y-auto">{renderContent()}</main>
    </div>
  )
}
