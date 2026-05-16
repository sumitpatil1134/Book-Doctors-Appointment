import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets_frontend/assets'

function Footer() {
  return (
    <footer className="mb-6 rounded-[32px] bg-slate-950 px-6 py-10 text-slate-200 sm:px-8 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <img src={assets.logo} alt="Doctor Appointment" className="w-40 rounded-xl bg-white p-2" />
          <p className="max-w-xl text-sm leading-7 text-slate-400">
            A calm, reliable appointment experience for patients who want to discover
            specialists, compare availability, and book with confidence.
          </p>
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.24em] text-slate-500">
            <span>24/7 access</span>
            <span>Trusted specialists</span>
            <span>Fast follow-ups</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Explore</p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-white">Home</Link>
            <Link to="/doctors" className="hover:text-white">All Doctors</Link>
            <Link to="/about" className="hover:text-white">About Us</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Support</p>
          <div className="mt-4 space-y-3 text-sm text-slate-400">
            <p>help@doctorappointment.dev</p>
            <p>+91 98765 43210</p>
            <p>Mon to Sat, 8:00 AM to 8:00 PM</p>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-white/10 pt-5 text-sm text-slate-500">
        Copyright 2026 Doctor Appointment. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
