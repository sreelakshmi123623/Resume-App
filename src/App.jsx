import {Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Landingpage from './Rpages/Landingpage'
import Resume from './Rpages/Resume'
import Form from './Rpages/Form'
import History from './Rpages/History'
import Footer from './Components/Footer'
import Pnf from './Rpages/Pnf'


function App() {

  return (
    <>
    <Header/>
    <Routes>
      <Route path='' element={<Landingpage/>}/>
      <Route path='Resume-generator' element={<Resume/>}/>
          <Route path='form' element={<Form/>}/>
          <Route path='History' element={<History/>}/>
              <Route path='/*' element={<Pnf/>}/>

    </Routes>
    <Footer/>
 
    </>
  )
}

export default App
