import React, { useEffect } from 'react'
import { JOBS_API, JOBS_HEADERS } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { setJobsData } from '../redux/jobsSlice'

const useJobs = () => {

    const dispatch = useDispatch()

    const getJobsData = async () => {
        const data = await fetch(JOBS_API,{
            headers:JOBS_HEADERS
        })
        const response = await data.json()
        console.log(response,"response");
        dispatch(setJobsData(response.results))
        
    }

    useEffect(()=>{
        getJobsData()
    },[])

}

export default useJobs