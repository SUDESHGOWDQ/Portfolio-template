import { useState } from 'react'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import DataForm from './components/DataFrom/DataForm'
import './App.css'

function App() {
  const [userData, setUserData] = useState(null);
  const [showPortfolio, setShowPortfolio] = useState(false);

  const handleFormSubmit = (data) => {
    setUserData(data);
    setShowPortfolio(true);
  };

  if (!showPortfolio) {
    return <DataForm onSubmit={handleFormSubmit} />;
  }

  return (
    <div className="app">
      <Header />
      <Hero userData={userData} />
      <About userData={userData} />
      <Projects userData={userData} />
      <Skills userData={userData} />
      <Contact userData={userData} />
      <Footer userData={userData} />
    </div>
  )
}

export default App
