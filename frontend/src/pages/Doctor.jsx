import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctor = () => {
  const { doctors, specialityData, isDoctorsLoading } = useContext(AppContext)
  const { specialty } = useParams()
  const visibleDoctors = specialty
    ? doctors.filter((doctor) => doctor.speciality === specialty)
    : doctors

  return (
    <div className="space-y-8 pt-6">
      <section className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Doctors</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              {specialty ? `${specialty} specialists` : 'Find the right doctor for your next visit'}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">
              Browse verified doctors, compare experience and fees, then open the profile
              that feels like the best fit.
            </p>
          </div>
          {specialty && (
            <Link to="/doctors" className="inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white">
              Clear filter
            </Link>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {specialityData.map((item) => {
            const active = item.speciality === specialty
            return (
              <Link
                key={item.speciality}
                to={`/doctors/${item.speciality}`}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-primary text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-primary/20 hover:text-primary'
                }`}
              >
                {item.speciality}
              </Link>
            )
          })}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {isDoctorsLoading && (
          <div className="rounded-[32px] border border-slate-100 bg-white p-5 text-sm text-slate-500 shadow-sm">
            Loading doctors...
          </div>
        )}
        {visibleDoctors.map((doctor) => (
          <Link
            key={doctor._id}
            to={`/appointments/${doctor._id}`}
            className="rounded-[32px] border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="rounded-[24px] bg-sky-50">
              <img src={doctor.image} alt={doctor.name} className="mx-auto h-72 object-contain" />
            </div>
            <div className="mt-5 space-y-2">
              <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available today
              </p>
              <h2 className="text-xl font-semibold text-slate-900">{doctor.name}</h2>
              <p className="text-sm text-slate-600">{doctor.speciality}</p>
              <p className="text-sm text-slate-500">
                {doctor.experience} | {doctor.degree} | ${doctor.fees}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}

export default Doctor
