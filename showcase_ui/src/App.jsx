import { Routes, Route } from 'react-router-dom'
import Header from './header/Header'
import './App.css'
import Services from "./services/Services";
function Home() {
  return (
    <main className="main">
      <h1>We Build. You Grow.</h1>
      <p>Professional freelance services tailored to your business needs.</p>
      <p>we solve for you</p>
      <a href="#contact" className="cta-btn">Get a Free Quote</a>
    </main>
  )
}

function Services() {
  return <main className="main"><h1>Our Services</h1></main>
}

function Portfolio() {
  return <main className="main"><h1>Portfolio</h1></main>
}

function About() {
  return <main className="main"><h1>About Us</h1></main>
}

function Contact() {
  return <main className="main"><h1>Contact Us</h1></main>
}

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Services />
      </Routes>
    </>
  )
}

export default App
