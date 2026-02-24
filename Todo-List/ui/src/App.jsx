import './App.css'
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap.bundle.js"
import { BrowserRouter, Routes ,Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Register from '../components/Register'
import Login from '../components/Login'
import Create from '../components/Create'
import View from '../components/View'
import Edit from '../components/Edit'
// import ProctectedRoute from './AuthGuard/ProctectedRoute'
// import PublicRoute from './AuthGuard/PublicRoute'
function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/create" element={<Create/>}/>
      <Route path="/view" element={<View/>}/>
      <Route path="/edit" element={<Edit/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
