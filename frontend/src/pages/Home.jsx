import React from 'react'
import Header from '../componets/Header'
import { assets } from '../assets/assets_frontend/assets'
import SpecialtiesMenu from '../componets/SpecialtiesMenu'
import TopDoctors from '../componets/TopDoctors'
import Rate from '../componets/Rate'

const trustStats = [
  { value: '15+', label: 'Verified doctors' },
  { value: '6', label: 'Specialties covered' },
  { value: '1.2k+', label: 'Appointments completed' },
]

const Home = () => {
  return (
    <div className="space-y-8 pt-6">
      <Header />
      <SpecialtiesMenu />
      <TopDoctors />
      <Rate trustStats={trustStats} />
    </div>
  )
}

export default Home
