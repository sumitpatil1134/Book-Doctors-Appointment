import React, { useContext, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets_frontend/assets'
import PaymentScanner from '../componets/PaymentScanner'
import { AppContext } from '../context/AppContext'

function Apponintment() {
  const { doctors, bookAppointment, isDoctorsLoading, user } = useContext(AppContext)
  const { docId } = useParams()
  const navigate = useNavigate()
  const doctor = doctors.find((item) => item._id === docId) || doctors[0]
  const relatedDoctors = doctors
    .filter((item) => item.speciality === doctor.speciality && item._id !== doctor._id)
    .slice(0, 3)
  const [selectedDate, setSelectedDate] = useState('2026-04-08')
  const [selectedSlot, setSelectedSlot] = useState('10:00 AM')
  const [paymentMethod, setPaymentMethod] = useState('Online payment')
  const [bookingMessage, setBookingMessage] = useState('')

  const availableSlots = ['10:00 AM', '12:30 PM', '3:00 PM', '5:30 PM']
  const upcomingDates = useMemo(
    () => ['2026-04-08', '2026-04-09', '2026-04-10', '2026-04-11'],
    [],
  )

  const formatDate = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })

  const handleConfirmBooking = async () => {
    const result = await bookAppointment({
      doctorId: doctor._id,
      date: selectedDate,
      time: selectedSlot,
      paymentMethod,
    })

    if (!result.success) {
      setBookingMessage(result.message)
      return
    }

    setBookingMessage(
      paymentMethod === 'Online payment'
        ? `Booking created. Complete payment in My Appointments to confirm ${selectedSlot} on ${formatDate(selectedDate)}.`
        : `Booking confirmed for ${selectedSlot} on ${formatDate(selectedDate)}.`,
    )

    window.setTimeout(() => {
      navigate('/my-appointments')
    }, 900)
  }

  return (
    <div className="space-y-8 pt-6">
      <section className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="rounded-[36px] bg-sky-50 p-6 shadow-sm">
          {isDoctorsLoading ? (
            <div className="flex min-h-[20rem] items-center justify-center text-sm text-slate-500">
              Loading doctor details...
            </div>
          ) : (
            <img src={doctor.image} alt={doctor.name} className="mx-auto h-full max-h-[28rem] object-contain" />
          )}
        </div>

        <div className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold text-slate-900">{doctor.name}</h1>
            <img src={assets.verified_icon} alt="Verified" className="h-6 w-6" />
          </div>
          <p className="mt-3 text-sm font-medium text-slate-600">
            {doctor.degree} | {doctor.speciality} | {doctor.experience}
          </p>

          <div className="mt-6 rounded-[24px] border border-slate-100 bg-slate-50 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              About doctor
              <img src={assets.info_icon} alt="" className="h-4 w-4" />
            </p>
            <p className="mt-3 text-sm leading-8 text-slate-600">{doctor.about}</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-slate-100 p-5">
              <p className="text-sm font-semibold text-slate-900">Consultation fee</p>
              <p className="mt-2 text-2xl font-bold text-primary">${doctor.fees}</p>
            </div>
            <div className="rounded-[24px] border border-slate-100 p-5">
              <p className="text-sm font-semibold text-slate-900">Clinic address</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {doctor.address.line1}
                <br />
                {doctor.address.line2}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-[28px] bg-slate-950 p-6 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-300">Booking</p>
            <h2 className="mt-2 text-2xl font-bold">Reserve a consultation slot</h2>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <label className="text-sm font-medium text-slate-200">
                Appointment date
                <select
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none"
                >
                  {upcomingDates.map((date) => (
                    <option key={date} value={date} className="text-slate-900">
                      {formatDate(date)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-sm font-medium text-slate-200">
                Payment method
                <select
                  value={paymentMethod}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none"
                >
                  <option value="Online payment" className="text-slate-900">Online payment</option>
                  <option value="Pay at clinic" className="text-slate-900">Pay at clinic</option>
                </select>
              </label>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {availableSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    selectedSlot === slot
                      ? 'border-white bg-white text-slate-900'
                      : 'border-white/15 text-white hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
            <div className="mt-6 rounded-[22px] bg-white/5 p-4 text-sm text-slate-200">
              <p className="font-semibold text-white">Booking summary</p>
              <p className="mt-2">
                {formatDate(selectedDate)} at {selectedSlot}
              </p>
              <p className="mt-1">Payment: {paymentMethod}</p>
            </div>
            {paymentMethod === 'Online payment' && (
              <div className="mt-6">
                <PaymentScanner
                  amount={doctor.fees}
                  title="Scanner for online payment"
                  subtitle="Scan this code in PhonePe, Google Pay, Paytm, or any UPI app before visiting the clinic."
                />
              </div>
            )}
            {bookingMessage && (
              <p className="mt-4 rounded-2xl bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                {bookingMessage}
              </p>
            )}
            {!user && (
              <p className="mt-4 rounded-2xl bg-amber-400/10 px-4 py-3 text-sm text-amber-200">
                Sign in first to save this booking to your account.
              </p>
            )}
            <button
              type="button"
              onClick={handleConfirmBooking}
              className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900"
            >
              Confirm booking
            </button>
          </div>
        </div>
      </section>

      <section className="rounded-[36px] bg-white p-6 shadow-sm lg:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">More options</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Similar doctors you may like</h2>
          </div>
          <Link to={`/doctors/${doctor.speciality}`} className="text-sm font-semibold text-primary">
            View all {doctor.speciality}
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {relatedDoctors.map((item) => (
            <Link
              key={item._id}
              to={`/appointments/${item._id}`}
              className="rounded-[28px] border border-slate-100 bg-slate-50 p-5 transition hover:-translate-y-1"
            >
              <img src={item.image} alt={item.name} className="mx-auto h-56 object-contain" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.experience} | ${item.fees}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Apponintment
