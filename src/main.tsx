import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AllPizza from './pages/AllPizza'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header'
import OnePizza from './pages/OnePizza'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Header/>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<AllPizza/>}/>
        <Route path='/pizza/:id' element={<OnePizza/>}/>
      </Routes>
    </BrowserRouter>
    <ToastContainer/>
  </StrictMode>,
)
