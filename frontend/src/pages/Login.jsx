import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

function Login() {
  const navigate = useNavigate()
  const { login, register, authLoading } = useContext(AppContext)
  const [mode, setMode] = useState('login')
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: 'emily.carter@example.com',
    password: 'password123',
    phone: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const action = mode === 'login' ? login : register
    const result = await action(formData)

    if (!result.success) {
      setMessage(result.message)
      return
    }

    setMessage(result.message)
    navigate('/my-appointments')
  }

  return (
    <div className="grid min-h-[70vh] items-center pt-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[36px] bg-slate-950 p-8 text-white lg:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">Welcome back</p>
        <h1 className="mt-3 text-4xl font-bold">Sign in to manage appointments with ease.</h1>
        <p className="mt-4 text-sm leading-8 text-slate-300">
          Review upcoming visits, update your details, and keep everything in one calm place.
        </p>
        <div className="mt-8 rounded-[28px] bg-white/5 p-5">
          <p className="text-sm font-semibold text-white">Demo backend account</p>
          <p className="mt-3 text-sm text-slate-300">Email: emily.carter@example.com</p>
          <p className="mt-1 text-sm text-slate-300">Password: password123</p>
        </div>
      </div>

      <div className="rounded-[36px] bg-white p-8 shadow-sm lg:p-10">
        <div className="mx-auto max-w-lg">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                mode === 'login' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                mode === 'register' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              Register
            </button>
          </div>

          <h2 className="mt-6 text-3xl font-bold text-slate-900">
            {mode === 'login' ? 'Access your account' : 'Create your account'}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            This form is now connected to the backend auth API.
          </p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone number"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
                />
              </>
            )}
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-primary"
            />
            {message && (
              <p className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                {message}
              </p>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white disabled:opacity-70"
            >
              {authLoading ? 'Please wait...' : mode === 'login' ? 'Continue' : 'Create account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
