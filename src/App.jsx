import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import Team from './Pages/Team'
import Services from './Pages/Services'
import Contact from './Pages/Contact'
import About from './Pages/About'



const App = () => {
  return (
    
   <Routes>
<Route path='/'element={<Home/>}></Route>
<Route path='/team'element={<Team/>}></Route>
<Route path='/services'element={<Services/>}></Route>
<Route path='/contact'element={<Contact/>}></Route>
<Route path='/about'element={<About/>}></Route>




   </Routes>
  )
}

export default App
