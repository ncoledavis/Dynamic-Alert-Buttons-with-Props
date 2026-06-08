import Toolbar from './Toolbar'
import './App.css'

function App() {
  return (
    <div className="landing">
      <header className="landing-header">
        <h1>Dynamic Toolbar</h1>
        <p>Click any button below to trigger an alert with its message.</p>
      </header>
      <main className="landing-main">
        <Toolbar />
      </main>
    </div>
  )
}

export default App
