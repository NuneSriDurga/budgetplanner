import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './components/Homepage.jsx'
import Dashboard from './components/Dashboard.jsx'
import IncomeSource from './components/IncomeSource.jsx'
import Expenses from './components/Expenses.jsx'
import Budget from './components/Budget.jsx'
import Reports from './components/Reports.jsx'
import SavingsTracker from './components/SavingsTracker.jsx'
import Profile from './components/Profile.jsx'
import AboutUs from './components/AboutUs.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Homepage/>}></Route>
    <Route path='/dashboard' element={<Dashboard/>}></Route>
    <Route path='/income' element={<IncomeSource/>}></Route>
    <Route path='/expenses' element={<Expenses/>}></Route>
    <Route path='/budget' element={<Budget/>}></Route>
    <Route path='/reports' element={<Reports/>}></Route>
    <Route path='/savings' element={<SavingsTracker/>}></Route>
    <Route path='/profile' element={<Profile/>}></Route>
    <Route path='/about' element={<AboutUs/>}></Route>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
