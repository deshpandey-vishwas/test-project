import React, { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import About from './pages/About'
import Contact from './pages/Contact'
import { Features } from './pages/Features'
import api from './configs/api'

const App = () => {

  const [message, setMessage] = useState('')

  const fetchData = async () => {
   try {
     const response = await api.get('/api/v1/user');
     
     if(response.data){
      setMessage(response.data.message)
     }
   } catch (error) {
    console.log(error);
    
   }
    
    
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home message={message} />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/features' element={<Features />} />
      </Routes>
    </div>
  )
}

export default App