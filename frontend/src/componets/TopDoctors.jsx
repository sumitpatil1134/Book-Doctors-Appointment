import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function TopDoctors() {
  const { doctors, isDoctorsLoading } = useContext(AppContext)
  const featuredDoctors = doctors.slice(0, 6)

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Top Doctors To Book
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-500">
          Simply browse through our extensive list of trusted doctors.
        </p>
      </div>

      <section className="rounded-[36px] bg-slate-950 p-6 text-white shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">Featured doctors</p>
            <h2 className="mt-2 text-3xl font-bold">Meet trusted specialists patients love</h2>
          </div>
         
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {isDoctorsLoading && (
            <div className="rounded-[28px] bg-white/6 p-5 text-sm text-slate-300">
              Loading doctors...
            </div>
          )}
          {featuredDoctors.map((doctor) => (
            <Link
              key={doctor._id}
              to={`/appointments/${doctor._id}`}
              className="rounded-[28px] bg-white/6 p-5 transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="rounded-[24px] bg-sky-100">
                <img src={doctor.image} alt={doctor.name} className="mx-auto h-64 object-contain" />
              </div>
              <div className="mt-5 space-y-2">
                <p className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                  Available today
                </p>
                <h3 className="text-xl font-semibold">{doctor.name}</h3>
                <p className="text-sm text-slate-300">{doctor.speciality}</p>
                <p className="text-sm text-slate-400">
                  {doctor.experience} experience | ${doctor.fees} consultation
                </p>
              </div>
            </Link>
          ))}
           <Link
            to="/doctors"
            className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
          >
            See all doctors
          </Link>
        </div>
      </section>
    </div>
  )
}

export default TopDoctors
