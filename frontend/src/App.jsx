import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router ,Routes ,Route} from 'react-router-dom' ;
import MyFeed from './pages/myfeed' ;

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/feed" element={<MyFeed/>} /> 
      </Routes>
    </Router>
  )
}

export default App
