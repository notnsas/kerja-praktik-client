import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, BrowserRouter, Routes, Route } from "react-router-dom"
// import { HomePage } from "./pages/HomePage"
import PredictionPage from './pages/PredictionPage'
import PredictionResultsPage from './pages/PredictionResultsPage.jsx'
import App from './App.jsx'
import "@radix-ui/themes/styles.css";
import './index.css'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
        <Route path="*" element={ <App /> }>
        </Route>
    </Routes>
  </BrowserRouter>,
)
