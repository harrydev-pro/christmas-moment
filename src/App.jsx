import { Routes, Route } from 'react-router-dom'
import Snowfall from './components/Snowfall.jsx'
import FairyLights from './components/FairyLights.jsx'
import Home from './pages/Home.jsx'
import RecipientPage from './pages/RecipientPage.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="scene relative min-h-dvh overflow-hidden">
      <Snowfall />
      <FairyLights />
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gift/:slug" element={<RecipientPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  )
}
