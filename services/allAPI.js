import { resume } from "react-dom/server"
import commonAPI from "./commonAPI"
import server_url from "./serverUrl"

//addResumeAPI-POST

export const addResumeAPI=async(resume)=>{
    return await commonAPI('POST',`${server_url}/resumes`,resume)
}

//editResumeAPI
export const editResumeAPI=async(id,resume)=>{
    return await commonAPI('PUT',`${server_url}/resumes/${id}`,resume)
}

//addDownloadHistoryAPI
export const addDownloadHistoryAPI=async(resume)=>{
    return await commonAPI('POST',`${server_url}/history`,resume)
}

//getDownloadHistoryAPI
export const getDownloadHistoryAPI=async()=>{
    return await commonAPI('GET',`${server_url}/history`,"")//"" empty string or {} empty object can applicable
}

//deleteDownloadHistoryAPI
export const deleteDownloadHistoryAPI=async(id)=>{
    return await commonAPI('DELETE',`${server_url}/history/${id}`,{})
}

// getAResumeAPI
export const getAResumeAPI=async(id)=>{
    return await commonAPI('GET',`${server_url}/resumes/${id}`,{})
}

// export default addResumeAPI