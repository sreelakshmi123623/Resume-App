import Box from '@mui/material/Box'
import React from 'react'
import Paper from '@mui/material/Paper';
import  Typography from '@mui/material/Typography';
import { Link} from 'react-router-dom';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import { Button } from '@mui/material';
import { MdDownload } from "react-icons/md";
import Edit  from './Edit';
import { MdHistory } from "react-icons/md";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addDownloadHistoryAPI } from '../../services/allAPI';
import { useState } from 'react';
// import { resume } from 'react-dom/server';


function Preview({userInput,finish,resumeId,setUserInput}) {
  // console.log(userInput);
  const[downloadStatus,setDownloadStatus]=useState(false)

//download resume

const downloadCV=async()=>{
  //to get screenshot
  const input=document.getElementById('result')
  const canvas=await html2canvas(input,{scale:2})
  const imgUrl=canvas.toDataURL("image/png")
  //to create pdf
  const pdf=new jsPDF()
  const pdfWidth=pdf.internal.pageSize.getWidth()
  const pdfHeight=pdf.internal.pageSize.getHeight()
  pdf.addImage(imgUrl,'PNG',0,0,pdfHeight,pdfWidth)
  pdf.save("resume.pdf")
  //getDate
  const localTimeandDate=new Date()
  const timestamp=`${localTimeandDate.toLocaleDateString()},${localTimeandDate.toLocaleTimeString()}`
  //proceed to api call to add downloadhistory
  try{
    const result=await addDownloadHistoryAPI({...userInput,imgUrl,timestamp})
    console.log(result);
    setDownloadStatus(true)
    
  }catch(err){
    console.log(err);
    
  }

}

  
  return (
    <div>
      {userInput.personalDetails.name!=""&& 
      <div className='flex-column' style={{marginTop:"100px"}}>

      {finish &&  <div className='d-flex justify-content-end align-items-center'>

          {/* download button */}
          <button onClick={downloadCV} className='btn fs-3 text-primary'><MdDownload /></button>

            {/* edit */}
            <div> <Edit resumeId={resumeId} setUpdateResume={setUserInput}/></div>

            {/* history button */}
          { downloadStatus&&<Link  to={'/History'} className='btn  fs-3 text-primary'><MdHistory /></Link>
              }
            {/*back  */}
            <Link to={'/Resume-generator'} className='btn  text-primary'>Back</Link>
        </div>
}
        <Box>
          <Paper elevation={5} id="result">
            <Typography variant="h4" align='center' component="h2">
              <h2>Name:{userInput.personalDetails.name}</h2>
            </Typography>
            <Typography variant="subtitle1" align='center' color='rgb(89, 115, 165)'>
              <p>Job title:{userInput.personalDetails.jobTitle}</p>
            </Typography>
             <Typography variant="body2" align='center' >
              <p>{userInput.personalDetails.location} | {userInput.personalDetails.email} | {userInput.personalDetails.phone}</p>
            </Typography>
             <Typography variant="body2" align='center' mb={4} >
              <Link href={userInput.personalDetails.github} target='_blank'>  </Link>{/* target="_blank"   - for go to a tag*/}
               <Link href={userInput.personalDetails.linkedIn}  target='_blank'> </Link>
                <Link href={userInput.personalDetails.portfolio} target='_blank'></Link>
            </Typography>
            {/* <Divider>CENTER</Divider>
      {content}
      <Divider textAlign="left">LEFT</Divider>
      {content}
      <Divider textAlign="right">RIGHT</Divider> */}
      <Divider>Summary</Divider>
      <div className='container-fluid d-flex'>
        <p>{userInput.summary}</p>
      </div>
            <Divider>Education</Divider>
              <Typography variant="h6" align='center' >
             <h6>{userInput.educationDetails.course}</h6>
             <p><span>{userInput.educationDetails.college}</span> | <span>{userInput.educationDetails.university}</span> | <span>{userInput.educationDetails.year}</span></p>
            </Typography>
                        <Divider>Professional Experience</Divider>
               <Typography variant="h6" align='center' >
             <h6>{userInput.experience.job}</h6>
             <p><span>{userInput.experience.company}</span> | <span>{userInput.experience.jobLocation}</span> | <span>{userInput.experience.duration}</span></p>
            </Typography>
                        <Divider>Skills</Divider>

                <Stack spacing={2} direction="row" sx={{flexWrap:"wrap",gap:"10px",padding:"10px"}}>
                 {userInput.skills.map(skill=> <Button variant='container bg-primary text-white'>{skill}</Button>)}
                  
                </Stack>
          </Paper>
        </Box>
      </div>}
    </div>
  )
}

export default Preview
