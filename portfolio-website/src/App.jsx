import CursorLabel from './components/CursorLabel'
import Dock from './components/Dock'
import { useReveal } from './hooks/useReveal'
import Activity from './sections/Activity'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import Journey from './sections/Journey'
import Numbers from './sections/Numbers'
import Shelf from './sections/Shelf'
import Stack from './sections/Stack'
import Work from './sections/Work'

export default function App() {
  useReveal()
  return (
    <>
      <a className="skip" href="#main">
        skip to content
      </a>
      <Dock />
      <main id="main">
        <Hero />
        <Work />
        <Numbers />
        <Activity />
        <Journey />
        <Stack />
        <Shelf />
      </main>
      <Contact />
      <CursorLabel />
    </>
  )
}
