import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import LifeInsurence from './LifeInsurence.tsx';
import HealthInsurence from './HealthInsurence.tsx';
import VehicleInsurence from './VehicalInsurence.tsx';
import { BrowserRouter, Routes, Route } from "react-router-dom"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path='/lifeinsurence' element={<LifeInsurence/>}/>
        <Route path='/healthinsurence' element={<HealthInsurence/>}/>
        <Route path='/vehicalinsurence' element={<VehicleInsurence/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
