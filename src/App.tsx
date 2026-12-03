import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Simulator from './components/Simulator'
import Housemates from './components/Housemates'
import PixSection from './components/PixSection'
import Faixa from './components/Faixa'
import { Download, Faq, Footer } from './components/Closing'
import { useReveal } from './components/ui'

export default function App() {
  useReveal()

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Faixa />
        <HowItWorks />
        <Simulator />
        <Housemates />
        <PixSection />
        <Faq />
        <Download />
      </main>
      <Footer />
    </>
  )
}
