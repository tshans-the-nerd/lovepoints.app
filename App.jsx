import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Dashboard from './pages/Dashboard'
import SendPoints from './pages/SendPoints'
import Wishlist from './pages/Wishlist'
import Achievements from './pages/Achievements'
import Profile from './pages/Profile'
import { createPageUrl } from './utils'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path={createPageUrl('Dashboard')} element={<Dashboard />} />
          <Route path={createPageUrl('SendPoints')} element={<SendPoints />} />
          <Route path={createPageUrl('Wishlist')} element={<Wishlist />} />
          <Route path={createPageUrl('Achievements')} element={<Achievements />} />
          <Route path={createPageUrl('Profile')} element={<Profile />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

