import React, { useContext } from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { AppContext } from '../context/AppContext'

function Myprofile() {
  const { user } = useContext(AppContext)
  const profileDetails = [
    ['Phone', user?.phone || 'Add your phone number after login'],
    ['Email', user?.email || 'Add your email after login'],
    ['Blood group', 'B+'],
    ['Primary goal', 'Routine wellness and specialist follow-ups'],
  ]

  return (
    <div className="grid gap-8 pt-6 lg:grid-cols-[0.75fr_1.25fr]">
      <section className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
        <img src={assets.profile_pic} alt="Patient profile" className="h-28 w-28 rounded-3xl object-cover" />
        <h1 className="mt-5 text-3xl font-bold text-slate-900">{user?.name || 'Guest patient'}</h1>
        <p className="mt-2 text-sm text-slate-500">Patient since 2024</p>

        <div className="mt-8 space-y-4">
          {profileDetails.map(([label, value]) => (
            <div key={label} className="rounded-[22px] border border-slate-100 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{label}</p>
              <p className="mt-2 text-sm text-slate-700">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Profile settings</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900">Keep your care details up to date</h2>

        <form className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            'Full name',
            'Email address',
            'Phone number',
            'Date of birth',
            'Address',
            'Emergency contact',
          ].map((label) => (
            <label key={label} className="text-sm font-medium text-slate-700">
              {label}
              <input
                type="text"
                placeholder={label}
                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
              />
            </label>
          ))}
          <button type="submit" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white md:col-span-2 md:justify-self-start">
            Save changes
          </button>
        </form>
      </section>
    </div>
  )
}

export default Myprofile
