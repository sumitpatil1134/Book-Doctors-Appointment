import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function SpecialtiesMenu() {
  const { specialityData, isDoctorsLoading } = useContext(AppContext)
  return (
   <div id='specialties' className="space-y-6">
     <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          Find By Speciality
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
          Discover trusted doctors by specialty
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-500">
          Simply browse through our extensive list of trusted doctors and schedule
          your appointment with ease.
        </p>
     </div>
     <section className="rounded-[36px] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary" >Specialties</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">Choose the care you need today</h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-500">
                Browse focused specialties, compare doctors quickly, and move from searching
                to booking without friction.
              </p>
            </div>
    
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
              {isDoctorsLoading && (
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-5 text-sm text-slate-500">
                  Loading specialties...
                </div>
              )}
              {specialityData.map((item) => (
                <Link
                  key={item.speciality}
                  to={`/doctors/${item.speciality}`}
                  className="group rounded-[28px] border border-slate-100 bg-slate-50 p-5 text-center transition hover:-translate-y-1 hover:border-primary/20 hover:bg-primary/5"
                >
                  <img src={item.image} alt={item.speciality} className="mx-auto h-16 w-16" />
                  <p className="mt-4 text-sm font-semibold text-slate-800 group-hover:text-primary">
                    {item.speciality}
                  </p>
                </Link>
              ))}
            </div>
          </section>
   </div>
  )
}

export default SpecialtiesMenu
