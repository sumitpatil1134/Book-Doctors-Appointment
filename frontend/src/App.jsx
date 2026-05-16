import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Doctor from './pages/Doctor'
import MyAppointments from './pages/MyAppointments'
import Login from './pages/Login'
import Myprofile from './pages/Myprofile'
import Apponintment from './pages/Apponintment'
import Navbar from './componets/Navbar'
import Footer from './componets/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <Navbar />
        <main className="flex-1 pb-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/doctors" element={<Doctor />} />
            <Route path="/doctors/:specialty" element={<Doctor />} />
            <Route path="/login" element={<Login />} />
            <Route path="/my-profile" element={<Myprofile />} />
            <Route path="/my-appointments" element={<MyAppointments />} />
            <Route path="/appointments/:docId" element={<Apponintment />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
