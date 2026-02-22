import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import useJobs from './hooks/useJobs'
import AppRoutes from './routes/AppRoutes'
import Footer from './components/Footer'

const App = () => {

  useJobs()

  return (
    <div className='overflow-hidden'>
      <Navbar/>
      <AppRoutes/>
      <Footer/>
    </div>
  )
}

export default App