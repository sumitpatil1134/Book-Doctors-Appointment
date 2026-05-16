import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Contact = () => {
  return (
    <div className="space-y-8 pt-6">
      <section className="grid gap-8 rounded-[36px] bg-white p-6 shadow-sm lg:grid-cols-[0.95fr_1.05fr] lg:p-8">
        <div className="overflow-hidden rounded-[28px] bg-sky-50">
          <img src={assets.contact_image} alt="Contact support" className="h-full w-full object-cover" />
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Contact</p>
          <h1 className="text-4xl font-bold text-slate-900">We're here when patients need a hand</h1>
          <p className="text-sm leading-8 text-slate-600">
            Reach out for booking support, account help, or questions about picking the
            right specialty for your next appointment.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Email</p>
              <p className="mt-2 text-sm text-slate-600">help@doctorappointment.dev</p>
            </div>
            <div className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Phone</p>
              <p className="mt-2 text-sm text-slate-600">+91 98765 43210</p>
            </div>
            <div className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Hours</p>
              <p className="mt-2 text-sm text-slate-600">Mon to Sat, 8:00 AM to 8:00 PM</p>
            </div>
            <div className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-900">Office</p>
              <p className="mt-2 text-sm text-slate-600">2nd Floor, Care Plaza, Bengaluru</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
