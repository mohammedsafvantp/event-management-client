
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Landing from './pages/Landing'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Pnf from './components/Pnf'
import Footer from './components/Footer'
import Dashboard from './adminpage/Dashboard'
import Eventlist from './adminpage/Eventlist'
import Userlist from './adminpage/Userlist'
import Bookinglist from './adminpage/Bookinglist'
import { Bounce, ToastContainer } from 'react-toastify'
import Ticket from './components/Ticket'



function App() {




  return (
    <>
   <ToastContainer position="top-center" autoClose={5000} theme="colored" transition={Bounce}/>
   <Routes>
        <Route path={'/'} element={<Landing/>}/>
        <Route path={'/home'} element={ <Home /> }/>
        <Route path={'/login'} element={<Auth/>}/>
        <Route path={'/register'} element={<Auth insideRegister={true}/>}/>
        <Route path={'/dashboard'} element={ <Dashboard /> }/>
        <Route path={'/eventlist'} element={<Eventlist/>}/>
        <Route path={'/userlist'} element={<Userlist/>}/>
        <Route path={'/bookinglist'} element={<Bookinglist/>}/>
        <Route path={'/ticket'} element={<Ticket/>}/>
        <Route path={'/*'} element={<Pnf/>}/>
   </Routes>
  
    
      
    </>
  )
}

export default App
