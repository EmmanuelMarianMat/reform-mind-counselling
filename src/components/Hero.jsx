import './Hero.css'
import Logo from './Logo'
import { contactInfo } from '../data'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-pattern"></div>
      </div>

      <div className="hero-content">
        <div className="hero-logo-container">
          <Logo />
        </div>

        <div className="hero-tagline">
          <span className="tagline-arc">{contactInfo.slogan}</span>
        </div>

        <h1 className="hero-title">
          <span className="title-main">RE-FORM MIND</span>
          <span className="title-sub">COUNSELLING CENTRE</span>
        </h1>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Hero
