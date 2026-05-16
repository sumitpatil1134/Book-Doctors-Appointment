import React from 'react'

function Rate({ trustStats }) {
  return (
     <section className="grid gap-4 rounded-[32px] bg-white p-6 shadow-sm sm:grid-cols-3">
        {trustStats.map((item) => (
          <div key={item.label} className="rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="text-3xl font-bold text-slate-900">{item.value}</p>
            <p className="mt-2 text-sm text-slate-500">{item.label}</p>
          </div>
        ))}
      </section>
  )
}

export default Rate
