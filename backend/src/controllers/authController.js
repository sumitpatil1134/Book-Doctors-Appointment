import { users } from '../data/mockData.js'

export function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required',
    })
  }

  const user = users.find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password
  )

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    })
  }

  return res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      token: 'demo-jwt-token',
    },
  })
}

export function register(req, res) {
  const { name, email, password, phone } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'name, email, and password are required',
    })
  }

  const existingUser = users.find((item) => item.email.toLowerCase() === email.toLowerCase())

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'User already exists with this email',
    })
  }

  const newUser = {
    id: `user-${users.length + 1}`,
    name,
    email,
    password,
    phone: phone || '',
  }

  users.push(newUser)

  return res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      token: 'demo-jwt-token',
    },
  })
}
