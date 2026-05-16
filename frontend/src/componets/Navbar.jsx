import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets_frontend/assets'
import { AppContext } from '../context/AppContext'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'All Doctors', to: '/doctors' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const navigate = useNavigate()
  const { user, logout } = useContext(AppContext)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 pt-4">
      <div className="rounded-[28px] border border-slate-200/80 bg-white/85 px-5 py-4 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.45)] backdrop-blur xl:px-8">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-3"
          >
            <img className="w-36 sm:w-40" src={assets.logo} alt="Doctor Appointment" />
            <span className="hidden rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-primary lg:inline-flex">
              Care that fits
            </span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-primary/10 hover:text-primary"
              >
                <span>{link.label}</span>
                <hr className="mx-auto mt-1 hidden h-0.5 w-2/3 border-none bg-primary" />
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex rounded-full border border-slate-200 p-2 text-slate-700 md:hidden"
              aria-label="Toggle navigation"
            >
              <img
                src={menuOpen ? assets.cross_icon : assets.menu_icon}
                alt=""
                className="h-5 w-5"
              />
            </button>

            {user ? (
              <div className="group relative hidden sm:block">
                <div className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-1.5">
                  <img
                    src={assets.profile_pic}
                    alt="Profile"
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div className="hidden text-left lg:block">
                    <p className="text-sm font-semibold text-slate-800">{user.name}</p>
                    <p className="text-xs text-slate-500">Patient dashboard</p>
                  </div>
                  <img src={assets.dropdown_icon} alt="" className="h-3 w-3" />
                </div>

                <div className="absolute right-0 top-full hidden pt-3 group-hover:block">
                  <div className="min-w-52 rounded-2xl border border-slate-200 bg-white p-3 text-sm text-slate-600 shadow-xl">
                    <button
                      type="button"
                      onClick={() => navigate('/my-profile')}
                      className="block w-full rounded-xl px-3 py-2 text-left hover:bg-slate-50 hover:text-slate-900"
                    >
                      My Profile
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/my-appointments')}
                      className="block w-full rounded-xl px-3 py-2 text-left hover:bg-slate-50 hover:text-slate-900"
                    >
                      My Appointments
                    </button>
                    <button
                      type="button"
                      onClick={logout}
                      className="block w-full rounded-xl px-3 py-2 text-left hover:bg-rose-50 hover:text-rose-600"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="hidden rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 sm:inline-flex"
              >
                Create account
              </button>
            )}
          </div>
        </div>

        {menuOpen && (
          <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-primary"
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                navigate(user ? '/my-appointments' : '/login')
              }}
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
            >
              {user ? 'Open dashboard' : 'Create account'}
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar
