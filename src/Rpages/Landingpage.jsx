import React from 'react'
import './landingpage.css';
import { Link } from 'react-router-dom';
import { Button } from '@mui/material';
function Landingpage() {
  return (
    <div>
      <section id='bg1'>
        <div className='row pt-5'>
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 box py-5 border rounded mt-5 text-center'>
            <h3 className='text-white'>Design to get hired.</h3>
            <h4 className='text-white mb-5'>your skills , your story , your job - all in one </h4>
            <Link to={'/Resume-generator'}> 
            <Button className='text-white' sx={{backgroundColor:'rgb(89, 115, 165)'}}
                variant="container">Make Your Resume
            </Button>
            </Link>
          </div>
          <div className='col-12 col-md-4'></div>
        </div>

      </section>
      <section >
        <h3 className='text-center p-5'>Tools</h3>
        <div className='row'>
          <div className='cols-12 col-md-6 p-5'>
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className='cols-12 col-md-6'>
            <img src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png" width={'70%'} alt="" />
          </div>

        </div>
      </section>
      <section id='bg2'></section>
      <section>
        <div className='row p-5'>
          <h3 className='text-center my-3'>Testimony</h3>
          <div className='cols-12 col-md-6'>
            <h4>Trusted by professionals worldwide.</h4>
                        <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
                        <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
                        <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className='cols-12 col-md-6'>
            <div className='row  my-4'>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
            </div>
            <div className='row my-3 my-4'>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
            
            </div>
            <div className='row  my-4'>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
              <div className='col-3'>
                 <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png" alt="" /></div>
            
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landingpage
