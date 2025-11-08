import axios from 'axios'
import React, { useEffect } from 'react'
import { JOB_API_END_POINT } from '../utils/constant'
import { useDispatch } from 'react-redux'
import { setAllAdminJobs} from '../redux/jobSlice'

const useGetAllAdminJobs = () => {
    const dispatch =useDispatch();
   useEffect(()=>{
    const fetechAllAdminJobs = async()=>{
        try{
        const res = await axios.get(`${JOB_API_END_POINT}/getadminjobs`,{withCredentials:true});
        if(res.data.success){
            //Sends an action to Redux to update the global state.
            dispatch(setAllAdminJobs(res.data.jobs))
        }
        }
        catch(error){
        console.log(error);
        }
    }
    fetechAllAdminJobs();
   },[])
}

export default useGetAllAdminJobs