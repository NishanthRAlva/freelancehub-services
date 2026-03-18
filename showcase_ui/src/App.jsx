import { Routes, Route } from 'react-router-dom'
import Header from './components/header/Header'
import './App.css'
import { Hero } from './components/Hero/Hero'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
      </Routes>
    </>
  )
}

export default App
