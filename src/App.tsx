import { useEffect, useState } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer'
import Header from './components/Header'
import CookieBanner from './components/CookieBanner'
import IntroScreen from './components/IntroScreen'
import TvGlitch from './components/TvGlitch'
import { basePath } from './config/site'
import { isIntroRecording, shouldShowIntro } from './utils/intro'
import Contact from './pages/Contact'
import GamePage from './pages/GamePage'
import Games from './pages/Games'
import Home from './pages/Home'
import Legal from './pages/Legal'
import Manifesto from './pages/Manifesto'
import Nebula from './pages/Nebula'
import News from './pages/News'
import NewsPost from './pages/NewsPost'
import Placeholder from './pages/Placeholder'
import Press from './pages/Press'
import ThePack from './pages/ThePack'
import WhatWeDo from './pages/WhatWeDo'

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
      {showIntro && <IntroScreen recording={isIntroRecording()} onDone={() => setShowIntro(false)} />}
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {!showIntro && <CookieBanner />}
      {/* Old-TV scanlines + random signal glitches; paused while the intro (which has its own CRT effect) plays */}
      <TvGlitch paused={showIntro} />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={basePath}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="games" element={<Games />} />
          <Route path="games/:slug" element={<GamePage />} />
          <Route path="what-we-do" element={<WhatWeDo />} />
          <Route path="nebula" element={<Nebula />} />
          <Route path="news" element={<News />} />
          <Route path="news/:slug" element={<NewsPost />} />
          <Route path="press" element={<Press />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal doc="privacy" />} />
          <Route path="terms" element={<Legal doc="terms" />} />
          <Route path="cookies" element={<Legal doc="cookies" />} />
          <Route path="manifesto" element={<Manifesto />} />
          <Route path="the-pack" element={<ThePack />} />
          <Route path="*" element={<Placeholder title="Lost in the static" tag="404" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
