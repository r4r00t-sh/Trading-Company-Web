import { Enquiry } from './components/Enquiry'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Partner } from './components/Partner'
import { Products } from './components/Products'
import { Quality } from './components/Quality'
import { ScrollProgress } from './components/ScrollProgress'
import { Sourcing } from './components/Sourcing'

function App() {
  return (
    <div className="site-shell">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Intro />
        <Products />
        <Sourcing />
        <Quality />
        <Partner />
        <Enquiry />
      </main>
      <Footer />
    </div>
  )
}

export default App
