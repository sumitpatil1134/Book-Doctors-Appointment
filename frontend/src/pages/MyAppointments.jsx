import React, { useContext, useState } from 'react'
import PaymentScanner from '../componets/PaymentScanner'
import { AppContext } from '../context/AppContext'

export default function MyAppointments() {
  const {
    user,
    appointments,
    payAppointment,
    rescheduleAppointment,
    scheduleFollowUp,
    cancelAppointment,
    isAppointmentsLoading,
    deleteAppointment,
  } = useContext(AppContext)
  const [editingAppointmentId, setEditingAppointmentId] = useState(null)
  const [rescheduleDate, setRescheduleDate] = useState('2026-04-15')
  const [rescheduleTime, setRescheduleTime] = useState('12:30 PM')
  const [pageMessage, setPageMessage] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [scannerAppointmentId, setScannerAppointmentId] = useState(null)

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })

  const handleReschedule = async (appointmentId) => {
    const isUpdated = await rescheduleAppointment(appointmentId, {
      date: rescheduleDate,
      time: rescheduleTime,
    })

    if (isUpdated) {
      setEditingAppointmentId(null)
      setPageMessage(`Appointment rescheduled to ${formatDate(rescheduleDate)} at ${rescheduleTime}.`)
    }
  }

  const handleScheduleFollowUp = async (appointmentId) => {
    const result = await scheduleFollowUp(appointmentId)

    if (result.success) {
      setPageMessage(
        `Follow-up scheduled on ${formatDate(result.appointment.date)} at ${result.appointment.time}.`,
      )
    } else {
      setPageMessage(result.message)
    }
  }

  const handleCancelAppointment = async (appointmentId) => {
    const isCanceled = await cancelAppointment(appointmentId)

    if (isCanceled) {
      setEditingAppointmentId(null)
      setPageMessage('Appointment canceled successfully.')
    }
  }

  const handleDeleteAppointment = async (appointmentId) => {
    const isDeleted = await deleteAppointment(appointmentId)

    if (isDeleted) {
      setEditingAppointmentId(null)
      setPageMessage('Canceled appointment deleted from your list.')
    }
  }

  const handlePayAppointment = async (appointmentId) => {
    const isPaid = await payAppointment(appointmentId)

    if (isPaid) {
      setScannerAppointmentId(null)
      setPageMessage('Payment completed and appointment confirmed.')
    } else {
      setPageMessage('Unable to complete payment right now.')
    }
  }

  const scannerAppointment =
    appointments.find((appointment) => appointment.id === scannerAppointmentId) || null

  const summaryCards = [
    {
      label: 'Total bookings',
      value: appointments.length,
    },
    {
      label: 'Pending payments',
      value: appointments.filter((appointment) => appointment.paymentStatus === 'Pending').length,
    },
    {
      label: 'Confirmed visits',
      value: appointments.filter((appointment) => appointment.bookingStatus === 'Confirmed').length,
    },
    {
      label: 'Canceled',
      value: appointments.filter((appointment) => appointment.bookingStatus === 'Canceled').length,
    },
  ]

  const filterOptions = ['All', 'Upcoming', 'Payment pending', 'Canceled']

  const filteredAppointments = appointments.filter((appointment) => {
    if (activeFilter === 'Upcoming') {
      return appointment.bookingStatus !== 'Canceled'
    }

    if (activeFilter === 'Payment pending') {
      return appointment.paymentStatus === 'Pending'
    }

    if (activeFilter === 'Canceled') {
      return appointment.bookingStatus === 'Canceled'
    }

    return true
  })

  const getStatusClasses = (status) => {
    if (status === 'Canceled') {
      return 'bg-rose-50 text-rose-600'
    }

    if (status === 'Awaiting payment') {
      return 'bg-amber-50 text-amber-700'
    }

    if (status === 'Rescheduled' || status === 'Follow-up scheduled') {
      return 'bg-sky-50 text-sky-700'
    }

    return 'bg-primary/10 text-primary'
  }

  return (
    <div className="space-y-8 pt-6">
      {!user && (
        <section className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
          <h1 className="text-3xl font-bold text-slate-900">Sign in to see your appointments</h1>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            Your bookings now load from the backend, so please login first to view and manage them.
          </p>
        </section>
      )}
      {user && (
        <>
          <section className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">My appointments</p>
            <h1 className="mt-3 text-4xl font-bold text-slate-900">Track upcoming visits and follow-ups</h1>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-600">
              Review confirmed bookings, complete pending payments, and reschedule visits when
              your day changes.
            </p>
            {pageMessage && (
              <p className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {pageMessage}
              </p>
            )}
          </section>

          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {summaryCards.map((card) => (
              <article key={card.label} className="rounded-[28px] bg-white p-5 shadow-sm">
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <p className="mt-3 text-3xl font-bold text-slate-900">{card.value}</p>
              </article>
            ))}
          </section>

          <section className="flex flex-wrap gap-3">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-700'
                }`}
              >
                {filter}
              </button>
            ))}
          </section>

          <div className="space-y-5">
            {isAppointmentsLoading && (
              <article className="rounded-[32px] bg-white p-8 text-center shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">Loading your appointments</h2>
                <p className="mt-3 text-sm text-slate-500">Pulling your latest bookings from the backend.</p>
              </article>
            )}
            {filteredAppointments.map((appointment) => (
              <article
                key={appointment.id}
                className="grid gap-5 rounded-[32px] border border-slate-100 bg-white p-5 shadow-sm lg:grid-cols-[0.22fr_1fr_auto]"
              >
            <div className="rounded-[24px] bg-sky-50 p-4">
              <img src={appointment.doctor.image} alt={appointment.doctor.name} className="mx-auto h-40 object-contain" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-semibold text-slate-900">{appointment.doctor.name}</h2>
              <p className="text-sm text-slate-600">{appointment.doctor.speciality}</p>
              <p className="text-sm text-slate-500">
                {formatDate(appointment.date)} at {appointment.time}
              </p>
              <p className="text-sm text-slate-500">
                {appointment.doctor.address.line1}, {appointment.doctor.address.line2}
              </p>
              <p className="text-sm text-slate-500">Confirmation: {appointment.confirmationCode}</p>
              <p className="text-sm text-slate-500">Payment method: {appointment.paymentMethod}</p>
              <p className="text-sm text-slate-500">Payment status: {appointment.paymentStatus}</p>
              <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">{appointment.notes}</p>

              {editingAppointmentId === appointment.id && (
                <div className="grid gap-3 rounded-[24px] border border-slate-100 bg-slate-50 p-4 md:grid-cols-[1fr_1fr_auto]">
                  <label className="text-sm font-medium text-slate-700">
                    New date
                    <input
                      type="date"
                      value={rescheduleDate}
                      onChange={(event) => setRescheduleDate(event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none"
                    />
                  </label>

                  <label className="text-sm font-medium text-slate-700">
                    New time
                    <select
                      value={rescheduleTime}
                      onChange={(event) => setRescheduleTime(event.target.value)}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none"
                    >
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="12:30 PM">12:30 PM</option>
                      <option value="3:00 PM">3:00 PM</option>
                      <option value="5:30 PM">5:30 PM</option>
                    </select>
                  </label>

                  <button
                    type="button"
                    onClick={() => handleReschedule(appointment.id)}
                    className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white md:self-end"
                  >
                    Save slot
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <span className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusClasses(appointment.bookingStatus)}`}>
                {appointment.bookingStatus}
              </span>
              {appointment.bookingStatus !== 'Canceled' && (
                <button
                  type="button"
                  onClick={() =>
                    setEditingAppointmentId((currentId) =>
                      currentId === appointment.id ? null : appointment.id,
                    )
                  }
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
                >
                  {editingAppointmentId === appointment.id ? 'Close reschedule' : 'Reschedule'}
                </button>
              )}
              {appointment.paymentStatus === 'Pending' && appointment.bookingStatus !== 'Canceled' ? (
                    <button
                      type="button"
                      onClick={() => setScannerAppointmentId(appointment.id)}
                      className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
                    >
                      Pay online
                    </button>
              ) : appointment.paymentStatus === 'Not required' ? (
                <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
                  Pay at clinic
                </span>
              ) : appointment.paymentStatus === 'Paid' ? (
                <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-600">
                  Payment completed
                </span>
              ) : (
                <span className="rounded-full bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-600">
                  Booking closed
                </span>
              )}
              {(appointment.bookingStatus === 'Confirmed' ||
                appointment.bookingStatus === 'Rescheduled' ||
                appointment.bookingStatus === 'Follow-up' ||
                appointment.bookingStatus === 'Follow-up scheduled') && (
                <button
                  type="button"
                  onClick={() => handleScheduleFollowUp(appointment.id)}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
                >
                  Schedule follow-up
                </button>
              )}
              {appointment.bookingStatus !== 'Canceled' && (
                <button
                  type="button"
                  onClick={() => handleCancelAppointment(appointment.id)}
                  className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600"
                >
                  Cancel appointment
                </button>
              )}
              {appointment.bookingStatus === 'Canceled' && (
                <button
                  type="button"
                  onClick={() => handleDeleteAppointment(appointment.id)}
                  className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Delete
                </button>
              )}
            </div>
              </article>
            ))}
            {filteredAppointments.length === 0 && (
              <article className="rounded-[32px] bg-white p-8 text-center shadow-sm">
                <h2 className="text-2xl font-semibold text-slate-900">No appointments in this view</h2>
                <p className="mt-3 text-sm text-slate-500">
                  Try another filter or book a new consultation to see it here.
                </p>
              </article>
            )}
          </div>

          {scannerAppointment && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
              <div className="w-full max-w-2xl rounded-[32px] bg-white p-6 shadow-2xl lg:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-emerald-600">Pay online</p>
                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                      Complete payment for {scannerAppointment.doctor.name}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      Scan the payment code below, finish the payment in your UPI app, then mark it as paid.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setScannerAppointmentId(null)}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
                  >
                    Close
                  </button>
                </div>

                <div className="mt-6">
                  <PaymentScanner
                    amount={scannerAppointment.doctor.fees}
                    title="Scanner to pay online"
                    subtitle={`Booking for ${formatDate(scannerAppointment.date)} at ${scannerAppointment.time}.`}
                  />
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handlePayAppointment(scannerAppointment.id)}
                    className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
                  >
                    I have paid
                  </button>
                  <button
                    type="button"
                    onClick={() => setScannerAppointmentId(null)}
                    className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
