import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './components/header/Header.jsx'
import Main from './components/Main/Main.jsx'
import Space from './components/Space/Space.jsx'
import Browse from './components/browse/Browse.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Header />
    <Main />
    <Space />
    <Browse />
  </StrictMode>,
)
