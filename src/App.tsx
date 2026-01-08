import Header from './components/Header'
import Hero from './components/Hero'
import Rankings from './components/Rankings'
import Programs from './components/Programs'
import Vision from './components/Vision'
import Scholarship from './components/Scholarship'
import Events from './components/Events'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Rankings />
        <Programs />
        <Scholarship />
        <Events />
      </main>
      <Footer />
    </div>
  )
}

export default App
