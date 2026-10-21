import { useEffect, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer'
import Header from './components/Header'
import IntroScreen from './components/IntroScreen'
import { shouldShowIntro } from './utils/intro'
import Games from './pages/Games'
import Home from './pages/Home'
import Manifesto from './pages/Manifesto'
import Placeholder from './pages/Placeholder'
import Services from './pages/Services'
import ThePack from './pages/ThePack'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function Layout() {
  const [showIntro, setShowIntro] = useState(shouldShowIntro)

  return (
    <>
      {showIntro && <IntroScreen onDone={() => setShowIntro(false)} />}
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="games" element={<Games />} />
          <Route path="manifesto" element={<Manifesto />} />
          <Route path="the-pack" element={<ThePack />} />
          <Route path="services" element={<Services />} />
          <Route path="*" element={<Placeholder title="Lost in the static" tag="404" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
