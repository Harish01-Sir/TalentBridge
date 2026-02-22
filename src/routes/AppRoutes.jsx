import React from 'react'
import { Route, Routes } from 'react-router-dom'
import JobsPage from '../pages/JobsPage'
import Hero from '../components/Hero'
import JobsDetail from '../pages/JobsDetail'
import SavedJobs from '../pages/SavedJobs'

const AppRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Hero/>}/>
            <Route path="/jobs" element={<JobsPage/>}/>
            <Route path='/jobs/:id' element={<JobsDetail/>}/>
            <Route path='/jobs/savedjobs' element={<SavedJobs/>}/>
        </Routes>
    </div>
  )
}

export default AppRoutes