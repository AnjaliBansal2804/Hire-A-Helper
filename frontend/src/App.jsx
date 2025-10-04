import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import './index.css';
import Landing from './pages/Landing';
import SignIn from './pages/Signin';
import SignUp from './pages/SignUp';
import Home from './pages/home' ;

function App() {

  return (
    <>
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="/signin" element={<SignIn/>} />
      <Route path="/signup" element={<SignUp/>} />
      <Route path='/home' element={<Home/>} />
     </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
