import { createSlice } from "@reduxjs/toolkit";

export const jobsSlice = createSlice({
    name:"jobs",
    initialState:{
        jobsData:[],
        searchValue:"",
        location:"",
        appliedSearch:"",
        appliedLocation:""
    },
    reducers:{
        setJobsData:(state,action) => {
            console.log(action,'action');
            state.jobsData = action.payload
            
        },
        setSearchValue:(state,action) => {
            state.searchValue = action.payload
        },
        setLocation:(state,action) => {
            state.location = action.payload
        },
        applyFilters:(state) => {
            state.appliedSearch = state.searchValue
            state.appliedLocation = state.location
        }
    }
})

export const {setJobsData,setSearchValue,setLocation,applyFilters} = jobsSlice.actions

export default jobsSlice.reducer