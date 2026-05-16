import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const values = [
  'Patient-first flows that feel simple during stressful moments.',
  'Specialist discovery built around trust, clarity, and speed.',
  'Consistent support before, during, and after appointments.',
]

const About = () => {
  return (
    <div className="space-y-8 pt-6">
      <section className="grid gap-8 rounded-[36px] bg-white p-6 shadow-sm lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
        <div className="overflow-hidden rounded-[28px] bg-sky-50">
          <img src={assets.about_image} alt="About Doctor Appointment" className="h-full w-full object-cover" />
        </div>

        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">About us</p>
          <h1 className="text-4xl font-bold text-slate-900">A modern appointment experience built for peace of mind</h1>
          <p className="text-sm leading-8 text-slate-600">
            Doctor Appointment brings together specialist discovery, quick scheduling,
            and follow-up visibility in one place so patients can focus on getting better,
            not navigating complexity.
          </p>
          <p className="text-sm leading-8 text-slate-600">
            We designed the product to feel approachable on mobile, dependable on desktop,
            and clear for first-time users who just want to find the right doctor fast.
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[32px] bg-slate-950 p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">Our vision</p>
          <h2 className="mt-3 text-3xl font-bold">Healthcare access should feel steady, not overwhelming.</h2>
          <p className="mt-4 text-sm leading-8 text-slate-300">
            From the first search to the follow-up visit, every step should reduce effort
            and make patients feel supported.
          </p>
        </div>

        <div className="rounded-[32px] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">What guides us</p>
          <div className="mt-5 space-y-4">
            {values.map((value) => (
              <div key={value} className="rounded-[22px] border border-slate-100 bg-slate-50 p-5">
                <p className="text-sm leading-7 text-slate-700">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
